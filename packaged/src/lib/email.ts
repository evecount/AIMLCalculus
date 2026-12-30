import { PRODUCT_NAME, REFUND_COPY, SUPPORT_EMAIL } from './constants';
import { signDownloadToken, signEmailPayload } from './tokens';

export async function sendDeliveryEmail(input: {
  to: string;
  orderId: string;
  baseUrl: string;
}): Promise<{ sent: boolean; reason?: string }> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return { sent: false, reason: 'RESEND_API_KEY is not set' };
  }

  const pdfToken = await signDownloadToken(input.orderId, 'pdf');
  const csvToken = await signDownloadToken(input.orderId, 'csv');
  const pdfUrl = `${input.baseUrl}/api/download?orderId=${encodeURIComponent(input.orderId)}&format=pdf&token=${encodeURIComponent(pdfToken)}`;
  const csvUrl = `${input.baseUrl}/api/download?orderId=${encodeURIComponent(input.orderId)}&format=csv&token=${encodeURIComponent(csvToken)}`;
  const from = process.env.RESEND_FROM_EMAIL?.trim() || `AIMLCalculus <${SUPPORT_EMAIL}>`;
  const subject = `${PRODUCT_NAME}: your PDF and checklist are ready`;
  const text = [
    `Your ${PRODUCT_NAME} is ready.`,
    '',
    `PDF: ${pdfUrl}`,
    `Checklist CSV: ${csvUrl}`,
    '',
    REFUND_COPY,
  ].join('\n');

  const payload = JSON.stringify({
    from,
    to: [input.to],
    subject,
    text,
  });

  const headers: Record<string, string> = {
    Authorization: `Bearer ${apiKey}`,
    'Content-Type': 'application/json',
  };
  const hmacSecret = process.env.RESEND_WEBHOOK_SECRET?.trim() || process.env.DOWNLOAD_TOKEN_SECRET?.trim();
  if (hmacSecret) {
    headers['X-AIML-Signature'] = signEmailPayload(hmacSecret, payload);
  }

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers,
    body: payload,
  });
  if (!response.ok) {
    return { sent: false, reason: `Resend returned ${response.status}` };
  }
  return { sent: true };
}
