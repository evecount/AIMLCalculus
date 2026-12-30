import { NextResponse } from 'next/server';
import { processStripeEvent } from '@/lib/fulfillment';
import { getStripe } from '@/lib/stripe';
import { requestBaseUrl } from '@/lib/urls';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET?.trim();
  if (!secret) {
    return NextResponse.json(
      { error: 'STRIPE_WEBHOOK_SECRET is not configured. Instant delivery still works on /success.' },
      { status: 503 },
    );
  }

  const signature = request.headers.get('stripe-signature');
  if (!signature) {
    return NextResponse.json({ error: 'Missing Stripe signature.' }, { status: 400 });
  }

  const rawBody = await request.text();
  let event;
  try {
    event = getStripe().webhooks.constructEvent(rawBody, signature, secret);
  } catch {
    return NextResponse.json({ error: 'Invalid Stripe signature.' }, { status: 400 });
  }

  try {
    const result = await processStripeEvent(event, requestBaseUrl(request));
    return NextResponse.json({ received: true, duplicate: result.duplicate });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Webhook handler failed.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
