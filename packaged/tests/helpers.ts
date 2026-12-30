import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { resetDbForTests } from '../src/lib/db';
import { setStripeFactoryForTests, type StripeLike } from '../src/lib/stripe';

export async function withTempDb<T>(fn: () => Promise<T>): Promise<T> {
  const dir = mkdtempSync(join(tmpdir(), 'aimlcalculus-'));
  process.env.SQLITE_PATH = join(dir, 'orders.db');
  delete process.env.TURSO_DATABASE_URL;
  delete process.env.DATABASE_URL;
  process.env.DOWNLOAD_TOKEN_SECRET = 'test-download-secret';
  await resetDbForTests();
  try {
    return await fn();
  } finally {
    setStripeFactoryForTests(null);
    await resetDbForTests();
  }
}

export function mockStripe(overrides: Partial<StripeLike> & { session?: Record<string, unknown> } = {}): StripeLike {
  const sessions = new Map<string, Record<string, unknown>>();
  const stripe: StripeLike = {
    checkout: {
      sessions: {
        create: async (params) => {
          const id = `cs_test_${sessions.size + 1}`;
          const session = {
            id,
            url: `https://checkout.stripe.test/${id}`,
            payment_status: 'unpaid',
            amount_total: 900,
            currency: 'usd',
            metadata: params.metadata,
            mode: params.mode,
            ...overrides.session,
          };
          sessions.set(id, session);
          return session as never;
        },
        retrieve: async (id: string) => {
          const stored = sessions.get(id) ?? {
            id,
            payment_status: 'paid',
            amount_total: 900,
            currency: 'usd',
            metadata: { orderId: 'missing' },
            customer_email: 'buyer@example.com',
            payment_intent: 'pi_test_1',
            ...overrides.session,
          };
          return stored as never;
        },
      },
    },
    webhooks: {
      constructEvent: (payload, header, secret) => {
        if (header !== 'valid' || secret !== 'whsec_test') {
          throw new Error('bad signature');
        }
        return JSON.parse(String(payload));
      },
    },
    charges: {
      retrieve: async (id: string) =>
        ({
          id,
          amount: 900,
          amount_refunded: 900,
          refunded: true,
          currency: 'usd',
          payment_intent: 'pi_test_1',
          metadata: {},
        }) as never,
    },
    ...overrides,
  };
  setStripeFactoryForTests(() => stripe);
  return stripe;
}
