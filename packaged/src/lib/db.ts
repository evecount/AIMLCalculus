import { mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { createClient, type Client } from '@libsql/client';
import pg from 'pg';

export type OrderStatus = 'pending' | 'paid' | 'refunded';

export type OrderRecord = {
  id: string;
  createdAt: string;
  planJson: string;
  status: OrderStatus;
  stripeSessionId: string | null;
  stripePaymentIntent: string | null;
  amountTotal: number | null;
  currency: string | null;
  customerEmail: string | null;
  downloadRevoked: boolean;
  fulfilledAt: string | null;
  refundedAt: string | null;
};

type SqlValue = string | number | null;

const SCHEMA = readFileSync(join(process.cwd(), 'migrations/001_init.sql'), 'utf8');

const cache = globalThis as unknown as {
  aimlDb?: Promise<Db>;
};

type Db = {
  exec(sql: string): Promise<void>;
  run(sql: string, params?: SqlValue[]): Promise<void>;
  get<T>(sql: string, params?: SqlValue[]): Promise<T | undefined>;
  all<T>(sql: string, params?: SqlValue[]): Promise<T[]>;
};

function toPg(sql: string): string {
  let index = 0;
  return sql.replace(/\?/g, () => `$${++index}`);
}

async function openSqlite(): Promise<Db> {
  const tursoUrl = process.env.TURSO_DATABASE_URL?.trim() ?? '';
  let client: Client;
  if (tursoUrl) {
    client = createClient({
      url: tursoUrl,
      authToken: process.env.TURSO_AUTH_TOKEN?.trim() || undefined,
    });
  } else {
    const file = process.env.SQLITE_PATH?.trim() || join(process.cwd(), 'data', 'orders.db');
    mkdirSync(dirname(file), { recursive: true });
    client = createClient({ url: `file:${file}` });
  }

  return {
    async exec(sql) {
      await client.executeMultiple(sql);
    },
    async run(sql, params = []) {
      await client.execute({ sql, args: params });
    },
    async get<T>(sql: string, params: SqlValue[] = []) {
      const result = await client.execute({ sql, args: params });
      return (result.rows[0] as T | undefined) ?? undefined;
    },
    async all<T>(sql: string, params: SqlValue[] = []) {
      const result = await client.execute({ sql, args: params });
      return result.rows as T[];
    },
  };
}

async function openPostgres(url: string): Promise<Db> {
  const pool = new pg.Pool({ connectionString: url, max: 5 });
  return {
    async exec(sql) {
      await pool.query(sql);
    },
    async run(sql, params = []) {
      await pool.query(toPg(sql), params);
    },
    async get<T>(sql: string, params: SqlValue[] = []) {
      const result = await pool.query(toPg(sql), params);
      return (result.rows[0] as T | undefined) ?? undefined;
    },
    async all<T>(sql: string, params: SqlValue[] = []) {
      const result = await pool.query(toPg(sql), params);
      return result.rows as T[];
    },
  };
}

async function openDb(): Promise<Db> {
  const turso = process.env.TURSO_DATABASE_URL?.trim() ?? '';
  const databaseUrl = process.env.DATABASE_URL?.trim() ?? '';
  const db = turso ? await openSqlite() : databaseUrl ? await openPostgres(databaseUrl) : await openSqlite();
  await db.exec(SCHEMA);
  return db;
}

export async function getDb(): Promise<Db> {
  cache.aimlDb ??= openDb().catch((error) => {
    cache.aimlDb = undefined;
    throw error;
  });
  return cache.aimlDb;
}

export async function resetDbForTests(): Promise<void> {
  cache.aimlDb = undefined;
}

function mapOrder(row: Record<string, unknown>): OrderRecord {
  return {
    id: String(row.id),
    createdAt: String(row.created_at),
    planJson: String(row.plan_json),
    status: row.status as OrderStatus,
    stripeSessionId: row.stripe_session_id ? String(row.stripe_session_id) : null,
    stripePaymentIntent: row.stripe_payment_intent ? String(row.stripe_payment_intent) : null,
    amountTotal: row.amount_total == null ? null : Number(row.amount_total),
    currency: row.currency ? String(row.currency) : null,
    customerEmail: row.customer_email ? String(row.customer_email) : null,
    downloadRevoked: Number(row.download_revoked) === 1,
    fulfilledAt: row.fulfilled_at ? String(row.fulfilled_at) : null,
    refundedAt: row.refunded_at ? String(row.refunded_at) : null,
  };
}

export async function insertOrder(order: {
  id: string;
  planJson: string;
}): Promise<void> {
  const db = await getDb();
  await db.run(
    `insert into orders (id, created_at, plan_json, status, download_revoked)
     values (?, ?, ?, 'pending', 0)`,
    [order.id, new Date().toISOString(), order.planJson],
  );
}

export async function attachCheckoutSession(orderId: string, sessionId: string): Promise<void> {
  const db = await getDb();
  await db.run(`update orders set stripe_session_id = ? where id = ?`, [sessionId, orderId]);
}

export async function getOrder(orderId: string): Promise<OrderRecord | undefined> {
  const db = await getDb();
  const row = await db.get<Record<string, unknown>>(`select * from orders where id = ?`, [orderId]);
  return row ? mapOrder(row) : undefined;
}

export async function getOrderBySessionId(sessionId: string): Promise<OrderRecord | undefined> {
  const db = await getDb();
  const row = await db.get<Record<string, unknown>>(`select * from orders where stripe_session_id = ?`, [sessionId]);
  return row ? mapOrder(row) : undefined;
}

export async function getOrderByPaymentIntent(paymentIntent: string): Promise<OrderRecord | undefined> {
  const db = await getDb();
  const row = await db.get<Record<string, unknown>>(
    `select * from orders where stripe_payment_intent = ?`,
    [paymentIntent],
  );
  return row ? mapOrder(row) : undefined;
}

export async function markOrderPaid(input: {
  orderId: string;
  sessionId: string;
  paymentIntent: string | null;
  amountTotal: number;
  currency: string;
  customerEmail: string | null;
}): Promise<OrderRecord> {
  const db = await getDb();
  const existing = await getOrder(input.orderId);
  if (!existing) {
    throw new Error('Order not found');
  }
  if (existing.status === 'refunded' || existing.downloadRevoked) {
    return existing;
  }
  await db.run(
    `update orders
     set status = 'paid',
         stripe_session_id = ?,
         stripe_payment_intent = ?,
         amount_total = ?,
         currency = ?,
         customer_email = ?,
         fulfilled_at = coalesce(fulfilled_at, ?)
     where id = ? and status != 'refunded'`,
    [
      input.sessionId,
      input.paymentIntent,
      input.amountTotal,
      input.currency,
      input.customerEmail,
      new Date().toISOString(),
      input.orderId,
    ],
  );
  const updated = await getOrder(input.orderId);
  if (!updated) throw new Error('Order not found after payment');
  return updated;
}

export async function revokeOrder(orderId: string): Promise<void> {
  const db = await getDb();
  await db.run(
    `update orders
     set status = 'refunded', download_revoked = 1, refunded_at = ?
     where id = ?`,
    [new Date().toISOString(), orderId],
  );
}

export async function hasProcessedEvent(eventId: string): Promise<boolean> {
  const db = await getDb();
  const row = await db.get<{ event_id: string }>(`select event_id from processed_events where event_id = ?`, [eventId]);
  return Boolean(row);
}

export async function markEventProcessed(eventId: string): Promise<void> {
  const db = await getDb();
  await db.run(`insert into processed_events (event_id, processed_at) values (?, ?) on conflict(event_id) do nothing`, [
    eventId,
    new Date().toISOString(),
  ]);
}

export async function getAppSecret(name: string, factory: () => string): Promise<string> {
  const db = await getDb();
  const existing = await db.get<{ value: string }>(`select value from app_secrets where name = ?`, [name]);
  if (existing?.value) return existing.value;
  const value = factory();
  await db.run(`insert into app_secrets (name, value) values (?, ?) on conflict(name) do nothing`, [name, value]);
  const stored = await db.get<{ value: string }>(`select value from app_secrets where name = ?`, [name]);
  return stored?.value ?? value;
}
