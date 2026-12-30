import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { POST as checkoutPost } from '../src/app/api/checkout/route';
import { GET as downloadGet } from '../src/app/api/download/route';
import { POST as webhookPost } from '../src/app/api/webhook/route';
import { getOrder, insertOrder } from '../src/lib/db';
import { processStripeEvent, verifyPaidSession } from '../src/lib/fulfillment';
import { parsePlanInput } from '../src/lib/plan-input';
import { buildStudyPlan } from '../src/lib/sequencer';
import { DEFAULT_STRIPE_PRICE_ID } from '../src/lib/constants';
import { signDownloadToken } from '../src/lib/tokens';
import { requestBaseUrl } from '../src/lib/urls';
import { mockStripe, withTempDb } from './helpers';

describe('request URL derivation', () => {
  it('uses forwarded proto and host when APP_BASE_URL is unset', () => {
    delete process.env.APP_BASE_URL;
    const request = new Request('http://internal/success', {
      headers: {
        host: 'internal',
        'x-forwarded-proto': 'https',
        'x-forwarded-host': 'plans.example.com',
      },
    });
    assert.equal(requestBaseUrl(request), 'https://plans.example.com');
  });
});

describe('Stripe checkout, success verification, webhooks, refunds', () => {
  it('creates a pending order and a payment-mode Checkout Session with server-side price', async () => {
    await withTempDb(async () => {
      process.env.STRIPE_SECRET_KEY = 'stripe_test_mock_key';
      let captured: Record<string, unknown> | undefined;
      mockStripe({
        checkout: {
          sessions: {
            create: async (params) => {
              captured = params as unknown as Record<string, unknown>;
              return {
                id: 'cs_test_checkout',
                url: 'https://checkout.stripe.test/cs_test_checkout',
                metadata: params.metadata,
              } as never;
            },
            retrieve: async () => {
              throw new Error('retrieve should not run during checkout');
            },
          },
        },
      });

      const body = new FormData();
      body.set('goal', 'ml-maths');
      body.set('level', 'rusty');
      body.set('weeks', '8');
      body.set('hoursPerWeek', '5');
      const response = await checkoutPost(
        new Request('http://127.0.0.1:43123/api/checkout', {
          method: 'POST',
          body,
          headers: { host: '127.0.0.1:43123' },
        }),
      );
      assert.equal(response.status, 303);
      assert.equal(response.headers.get('location'), 'https://checkout.stripe.test/cs_test_checkout');
      assert.equal(captured?.mode, 'payment');
      const lineItems = captured?.line_items as Array<{ price: string }>;
      assert.equal(lineItems[0].price, DEFAULT_STRIPE_PRICE_ID);
      const metadata = captured?.metadata as Record<string, string>;
      assert.deepEqual(Object.keys(metadata), ['orderId']);
      assert.match(String(captured?.success_url), /\/success\?session_id=\{CHECKOUT_SESSION_ID\}$/);
      const order = await getOrder(metadata.orderId);
      assert.equal(order?.status, 'pending');
    });
  });

  it('verifies a paid US$9 session on success and rejects unpaid or wrong amounts', async () => {
    await withTempDb(async () => {
      const plan = buildStudyPlan(parsePlanInput({ goal: 'ml-maths', level: 'rusty', weeks: 8, hoursPerWeek: 5 }));
      await insertOrder({ id: 'order_paid', planJson: JSON.stringify(plan) });

      mockStripe({
        checkout: {
          sessions: {
            create: async () => {
              throw new Error('unused');
            },
            retrieve: async (id: string) =>
              ({
                id,
                payment_status: 'paid',
                amount_total: 900,
                currency: 'usd',
                metadata: { orderId: 'order_paid' },
                customer_email: 'buyer@example.com',
                payment_intent: 'pi_test_1',
              }) as never,
          },
        },
      });

      const verified = await verifyPaidSession('cs_paid');
      assert.equal(verified.order.status, 'paid');

      mockStripe({
        checkout: {
          sessions: {
            create: async () => {
              throw new Error('unused');
            },
            retrieve: async (id: string) =>
              ({
                id,
                payment_status: 'unpaid',
                amount_total: 900,
                currency: 'usd',
                metadata: { orderId: 'order_paid' },
              }) as never,
          },
        },
      });
      await assert.rejects(() => verifyPaidSession('cs_unpaid'));

      mockStripe({
        checkout: {
          sessions: {
            create: async () => {
              throw new Error('unused');
            },
            retrieve: async (id: string) =>
              ({
                id,
                payment_status: 'paid',
                amount_total: 1200,
                currency: 'usd',
                metadata: { orderId: 'order_paid' },
              }) as never,
          },
        },
      });
      await assert.rejects(() => verifyPaidSession('cs_wrong_amount'));
    });
  });

  it('serves PDF and CSV downloads only with a valid token after payment', async () => {
    await withTempDb(async () => {
      const plan = buildStudyPlan(parsePlanInput({ goal: 'ml-maths', level: 'rusty', weeks: 8, hoursPerWeek: 5 }));
      await insertOrder({ id: 'order_dl', planJson: JSON.stringify(plan) });
      mockStripe({
        checkout: {
          sessions: {
            create: async () => {
              throw new Error('unused');
            },
            retrieve: async (id: string) =>
              ({
                id,
                payment_status: 'paid',
                amount_total: 900,
                currency: 'usd',
                metadata: { orderId: 'order_dl' },
                payment_intent: 'pi_dl',
              }) as never,
          },
        },
      });
      await verifyPaidSession('cs_dl');
      const token = await signDownloadToken('order_dl', 'csv');
      const ok = await downloadGet(
        new Request(`http://127.0.0.1:43123/api/download?orderId=order_dl&format=csv&token=${encodeURIComponent(token)}`),
      );
      assert.equal(ok.status, 200);
      assert.match(await ok.text(), /topic_id/);

      const denied = await downloadGet(
        new Request('http://127.0.0.1:43123/api/download?orderId=order_dl&format=csv&token=bad'),
      );
      assert.equal(denied.status, 403);
    });
  });

  it('rejects unsigned webhooks, fulfills once, ignores duplicates, and revokes on full refund', async () => {
    await withTempDb(async () => {
      process.env.STRIPE_WEBHOOK_SECRET = 'whsec_test';
      const plan = buildStudyPlan(parsePlanInput({ goal: 'ml-maths', level: 'rusty', weeks: 8, hoursPerWeek: 5 }));
      await insertOrder({ id: 'order_wh', planJson: JSON.stringify(plan) });
      mockStripe({
        checkout: {
          sessions: {
            create: async () => {
              throw new Error('unused');
            },
            retrieve: async (id: string) =>
              ({
                id,
                payment_status: 'paid',
                amount_total: 900,
                currency: 'usd',
                metadata: { orderId: 'order_wh' },
                payment_intent: 'pi_test_1',
                customer_email: 'buyer@example.com',
              }) as never,
          },
        },
      });

      const unsigned = await webhookPost(
        new Request('http://127.0.0.1:43123/api/webhook', {
          method: 'POST',
          body: '{}',
        }),
      );
      assert.equal(unsigned.status, 400);

      const event = {
        id: 'evt_1',
        type: 'checkout.session.completed',
        data: { object: { id: 'cs_wh' } },
      };
      const first = await webhookPost(
        new Request('http://127.0.0.1:43123/api/webhook', {
          method: 'POST',
          headers: { 'stripe-signature': 'valid' },
          body: JSON.stringify(event),
        }),
      );
      assert.equal(first.status, 200);
      assert.equal((await getOrder('order_wh'))?.status, 'paid');

      const duplicate = await webhookPost(
        new Request('http://127.0.0.1:43123/api/webhook', {
          method: 'POST',
          headers: { 'stripe-signature': 'valid' },
          body: JSON.stringify(event),
        }),
      );
      assert.equal(duplicate.status, 200);
      assert.equal((await duplicate.json()).duplicate, true);

      const refund = await processStripeEvent({
        id: 'evt_refund',
        type: 'charge.refunded',
        data: {
          object: {
            id: 'ch_1',
            amount: 900,
            amount_refunded: 900,
            refunded: true,
            currency: 'usd',
            payment_intent: 'pi_test_1',
            metadata: {},
          },
        },
      } as never);
      assert.equal(refund.duplicate, false);
      const revoked = await getOrder('order_wh');
      assert.equal(revoked?.status, 'refunded');
      assert.equal(revoked?.downloadRevoked, true);

      const token = await signDownloadToken('order_wh', 'pdf');
      const blocked = await downloadGet(
        new Request(`http://127.0.0.1:43123/api/download?orderId=order_wh&format=pdf&token=${encodeURIComponent(token)}`),
      );
      assert.equal(blocked.status, 403);
    });
  });
});
