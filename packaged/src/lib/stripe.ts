import Stripe from 'stripe';
import { DEFAULT_STRIPE_PRICE_ID, PRICE_CURRENCY, PRICE_USD_CENTS } from './constants';

export type StripeLike = {
  checkout: {
    sessions: {
      create: (
        params: Stripe.Checkout.SessionCreateParams,
        options?: Stripe.RequestOptions,
      ) => Promise<Stripe.Checkout.Session>;
      retrieve: (id: string) => Promise<Stripe.Checkout.Session>;
    };
  };
  webhooks: {
    constructEvent: (payload: string | Buffer, header: string, secret: string) => Stripe.Event;
  };
  charges?: {
    retrieve: (id: string) => Promise<Stripe.Charge>;
  };
};

let stripeFactory: (() => StripeLike) | null = null;

export function setStripeFactoryForTests(factory: (() => StripeLike) | null) {
  stripeFactory = factory;
}

export function getStripePriceId(): string {
  return process.env.STRIPE_PRICE_ID?.trim() || DEFAULT_STRIPE_PRICE_ID;
}

export function getStripe(): StripeLike {
  if (stripeFactory) return stripeFactory();
  const key = process.env.STRIPE_SECRET_KEY?.trim();
  if (!key) {
    throw new Error('STRIPE_SECRET_KEY is not configured');
  }
  return new Stripe(key);
}

export function randomIntegrationSuffix(length = 8): string {
  const alphabet = 'abcdefghijklmnopqrstuvwxyz';
  let out = '';
  for (let i = 0; i < length; i += 1) {
    out += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return out;
}

export function isPaidUsdNine(session: {
  payment_status?: string | null;
  amount_total?: number | null;
  currency?: string | null;
}): boolean {
  return (
    session.payment_status === 'paid' &&
    session.amount_total === PRICE_USD_CENTS &&
    session.currency === PRICE_CURRENCY
  );
}

export function paymentIntentId(session: Stripe.Checkout.Session): string | null {
  if (!session.payment_intent) return null;
  return typeof session.payment_intent === 'string' ? session.payment_intent : session.payment_intent.id;
}
