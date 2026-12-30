import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import { getAppSecret } from './db';

const TOKEN_TTL_MS = 1000 * 60 * 60 * 24 * 30;

export async function downloadSecret(): Promise<string> {
  const fromEnv = process.env.DOWNLOAD_TOKEN_SECRET?.trim();
  if (fromEnv) return fromEnv;
  return getAppSecret('DOWNLOAD_TOKEN_SECRET', () => randomBytes(32).toString('hex'));
}

export async function signDownloadToken(orderId: string, format: 'pdf' | 'csv', now = Date.now()): Promise<string> {
  const exp = now + TOKEN_TTL_MS;
  const payload = `${orderId}.${format}.${exp}`;
  const secret = await downloadSecret();
  const sig = createHmac('sha256', secret).update(payload).digest('hex');
  return `${payload}.${sig}`;
}

export async function verifyDownloadToken(
  token: string,
  expectedOrderId: string,
  expectedFormat: 'pdf' | 'csv',
  now = Date.now(),
): Promise<boolean> {
  const parts = token.split('.');
  if (parts.length !== 4) return false;
  const [orderId, format, expRaw, sig] = parts;
  if (orderId !== expectedOrderId || format !== expectedFormat) return false;
  const exp = Number(expRaw);
  if (!Number.isFinite(exp) || exp < now) return false;
  const payload = `${orderId}.${format}.${expRaw}`;
  const secret = await downloadSecret();
  const expected = createHmac('sha256', secret).update(payload).digest('hex');
  const a = Buffer.from(sig, 'hex');
  const b = Buffer.from(expected, 'hex');
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export function signEmailPayload(secret: string, payload: string): string {
  return createHmac('sha256', secret).update(payload).digest('hex');
}

export function verifyEmailSignature(secret: string, payload: string, signature: string): boolean {
  const expected = signEmailPayload(secret, payload);
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}
