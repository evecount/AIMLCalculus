import type Stripe from 'stripe';
import {
  getOrder,
  getOrderByPaymentIntent,
  getOrderBySessionId,
  hasProcessedEvent,
  markEventProcessed,
  markOrderPaid,
  revokeOrder,
  type OrderRecord,
} from './db';
import { sendDeliveryEmail } from './email';
import { getStripe, isPaidUsdNine, paymentIntentId } from './stripe';
import { PRICE_CURRENCY, PRICE_USD_CENTS } from './constants';

export async function verifyPaidSession(sessionId: string): Promise<{
  session: Stripe.Checkout.Session;
  order: OrderRecord;
}> {
  const stripe = getStripe();
  const session = await stripe.checkout.sessions.retrieve(sessionId);
  if (!isPaidUsdNine(session)) {
    throw new Error('This checkout session is not a completed US$9 payment.');
  }
  const orderId = session.metadata?.orderId;
  if (!orderId) {
    throw new Error('Checkout session is missing order metadata.');
  }
  const order = (await getOrder(orderId)) ?? (await getOrderBySessionId(session.id));
  if (!order) {
    throw new Error('Order not found.');
  }
  if (order.stripeSessionId && order.stripeSessionId !== session.id) {
    throw new Error('Checkout session does not match the stored order.');
  }
  const paid = await markOrderPaid({
    orderId: order.id,
    sessionId: session.id,
    paymentIntent: paymentIntentId(session),
    amountTotal: session.amount_total ?? PRICE_USD_CENTS,
    currency: session.currency ?? PRICE_CURRENCY,
    customerEmail: session.customer_details?.email ?? session.customer_email ?? null,
  });
  if (paid.status === 'refunded' || paid.downloadRevoked) {
    throw new Error('This order was refunded and the download is no longer available.');
  }
  return { session, order: paid };
}

async function fulfillCheckoutSession(sessionId: string, baseUrl?: string): Promise<void> {
  const { order, session } = await verifyPaidSession(sessionId);
  const email = order.customerEmail ?? session.customer_details?.email ?? session.customer_email;
  if (email && baseUrl) {
    await sendDeliveryEmail({ to: email, orderId: order.id, baseUrl });
  }
}

async function handleRefund(charge: Stripe.Charge): Promise<void> {
  const fullRefund = charge.refunded === true || (charge.amount_refunded ?? 0) >= (charge.amount ?? 0);
  if (!fullRefund) return;
  if (charge.currency !== PRICE_CURRENCY || charge.amount !== PRICE_USD_CENTS) return;

  const paymentIntent =
    typeof charge.payment_intent === 'string' ? charge.payment_intent : charge.payment_intent?.id ?? null;
  const order =
    (paymentIntent ? await getOrderByPaymentIntent(paymentIntent) : undefined) ??
    (charge.metadata?.orderId ? await getOrder(charge.metadata.orderId) : undefined);
  if (order) {
    await revokeOrder(order.id);
  }
}

export async function processStripeEvent(event: Stripe.Event, baseUrl?: string): Promise<{ duplicate: boolean }> {
  if (await hasProcessedEvent(event.id)) {
    return { duplicate: true };
  }

  const stripe = getStripe();

  if (event.type === 'checkout.session.completed' || event.type === 'checkout.session.async_payment_succeeded') {
    const snapshot = event.data.object as Stripe.Checkout.Session;
    const session = await stripe.checkout.sessions.retrieve(snapshot.id);
    if (session.payment_status !== 'unpaid') {
      if (!isPaidUsdNine(session)) {
        throw new Error('Webhook session failed amount or currency checks.');
      }
      await fulfillCheckoutSession(session.id, baseUrl);
    }
  } else if (event.type === 'checkout.session.async_payment_failed') {
    // Leave the order pending; the buyer can retry checkout.
  } else if (event.type === 'charge.refunded') {
    const snapshot = event.data.object as Stripe.Charge;
    const charge = stripe.charges ? await stripe.charges.retrieve(snapshot.id) : snapshot;
    await handleRefund(charge);
  }

  await markEventProcessed(event.id);
  return { duplicate: false };
}
