import { REFUND_COPY } from '@/lib/constants';
import { verifyPaidSession } from '@/lib/fulfillment';
import type { StudyPlan } from '@/lib/sequencer';
import { signDownloadToken } from '@/lib/tokens';

export const runtime = 'nodejs';

export default async function SuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const { session_id: sessionId } = await searchParams;
  if (!sessionId) {
    return (
      <section className="hero">
        <h1>Missing checkout session</h1>
        <p>Return from Stripe Checkout to open your downloads.</p>
      </section>
    );
  }

  try {
    const { order } = await verifyPaidSession(sessionId);
    const plan = JSON.parse(order.planJson) as StudyPlan;
    const pdfToken = await signDownloadToken(order.id, 'pdf');
    const csvToken = await signDownloadToken(order.id, 'csv');
    const pdfHref = `/api/download?orderId=${encodeURIComponent(order.id)}&format=pdf&token=${encodeURIComponent(pdfToken)}`;
    const csvHref = `/api/download?orderId=${encodeURIComponent(order.id)}&format=csv&token=${encodeURIComponent(csvToken)}`;

    return (
      <>
        <section className="hero">
          <p className="kicker">Payment confirmed</p>
          <h1>Your study plan is ready</h1>
          <p>
            {plan.goalLabel} · {plan.input.weeks} weeks · {plan.scheduledTopicCount} topics. Downloads are available now,
            even if email delivery is not configured yet.
          </p>
        </section>
        <section className="card" style={{ marginBottom: 32 }}>
          <div className="actions">
            <a className="button" href={pdfHref}>
              Download printable PDF
            </a>
            <a className="button secondary" href={csvHref}>
              Download checklist CSV
            </a>
          </div>
          <p className="muted">{REFUND_COPY}</p>
        </section>
      </>
    );
  } catch (error) {
    return (
      <section className="hero">
        <h1>Payment could not be verified</h1>
        <div className="error">{error instanceof Error ? error.message : 'Verification failed.'}</div>
        <p>
          If you were charged and this page still fails, email gwen@evecount.com with your Stripe receipt and we will
          make it right.
        </p>
      </section>
    );
  }
}
