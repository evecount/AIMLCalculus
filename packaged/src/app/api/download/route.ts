import { NextResponse } from 'next/server';
import { buildChecklistCsv } from '@/lib/csv';
import { getOrder } from '@/lib/db';
import { buildStudyPlanPdf } from '@/lib/pdf';
import type { StudyPlan } from '@/lib/sequencer';
import { verifyDownloadToken } from '@/lib/tokens';

export const runtime = 'nodejs';

export async function GET(request: Request) {
  const url = new URL(request.url);
  const orderId = url.searchParams.get('orderId') ?? '';
  const format = url.searchParams.get('format');
  const token = url.searchParams.get('token') ?? '';

  if (!orderId || (format !== 'pdf' && format !== 'csv') || !token) {
    return NextResponse.json({ error: 'Missing download parameters.' }, { status: 400 });
  }

  const valid = await verifyDownloadToken(token, orderId, format);
  if (!valid) {
    return NextResponse.json({ error: 'This download link is invalid or expired.' }, { status: 403 });
  }

  const order = await getOrder(orderId);
  if (!order || order.status !== 'paid' || order.downloadRevoked) {
    return NextResponse.json({ error: 'This download is not available.' }, { status: 403 });
  }

  const plan = JSON.parse(order.planJson) as StudyPlan;
  if (format === 'csv') {
    const csv = buildChecklistCsv(plan);
    return new NextResponse(csv, {
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': `attachment; filename="aimlcalculus-checklist-${order.id.slice(0, 8)}.csv"`,
      },
    });
  }

  const pdf = await buildStudyPlanPdf(plan);
  return new NextResponse(new Uint8Array(pdf), {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="aimlcalculus-study-plan-${order.id.slice(0, 8)}.pdf"`,
    },
  });
}
