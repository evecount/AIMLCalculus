import { randomUUID } from 'node:crypto';
import { NextResponse } from 'next/server';
import { attachCheckoutSession, insertOrder } from '@/lib/db';
import { parsePlanInput } from '@/lib/plan-input';
import { buildStudyPlan } from '@/lib/sequencer';
import { getStripe, getStripePriceId, randomIntegrationSuffix } from '@/lib/stripe';
import { requestBaseUrl } from '@/lib/urls';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  try {
    const form = await request.formData();
    const input = parsePlanInput({
      goal: String(form.get('goal') ?? ''),
      level: String(form.get('level') ?? ''),
      weeks: String(form.get('weeks') ?? ''),
      hoursPerWeek: String(form.get('hoursPerWeek') ?? ''),
    });
    const plan = buildStudyPlan(input);
    const orderId = randomUUID();
    await insertOrder({ id: orderId, planJson: JSON.stringify(plan) });

    const stripe = getStripe();
    const baseUrl = requestBaseUrl(request);
    const session = await stripe.checkout.sessions.create(
      {
        mode: 'payment',
        line_items: [{ price: getStripePriceId(), quantity: 1 }],
        success_url: `${baseUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${baseUrl}/cancel?${new URLSearchParams({
          goal: input.goal,
          level: input.level,
          weeks: String(input.weeks),
          hoursPerWeek: String(input.hoursPerWeek),
        }).toString()}`,
        metadata: { orderId },
        integration_identifier: `aimlcalculus_hosted_${randomIntegrationSuffix()}`,
      },
      { idempotencyKey: `checkout_${orderId}` },
    );

    if (!session.url) {
      throw new Error('Stripe did not return a checkout URL.');
    }
    await attachCheckoutSession(orderId, session.id);
    return NextResponse.redirect(session.url, 303);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Checkout could not start.';
    const url = new URL('/', requestBaseUrl(request));
    url.searchParams.set('error', message);
    return NextResponse.redirect(url, 303);
  }
}
