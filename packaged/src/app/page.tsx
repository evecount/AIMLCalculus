import { PlanForm } from '@/components/PlanForm';
import { PRODUCT_NAME, REFUND_COPY } from '@/lib/constants';
import { syllabusStats } from '@/lib/sequencer';

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const params = await searchParams;
  const stats = syllabusStats();

  return (
    <>
      <section className="hero">
        <p className="kicker">Zero AI · single-use tool</p>
        <h1>{PRODUCT_NAME}</h1>
        <p>
          Pick a goal, your current level, a duration, and weekly hours. The app sequences the existing calculus-for-ML
          syllabus into a week-by-week plan. Week 1 is free to preview. The full printable PDF and checklist CSV are a
          one-time US$9 download.
        </p>
      </section>

      {params.error ? <div className="error">{params.error}</div> : null}

      <section className="grid grid-3" style={{ marginBottom: 24 }}>
        <article className="card">
          <p className="kicker">Syllabus</p>
          <h2>
            {stats.units} units · {stats.topics} topics
          </h2>
          <p className="muted">Every topic already has an academic explanation and a plain-English ML translation.</p>
        </article>
        <article className="card">
          <p className="kicker">Practice</p>
          <h2>{stats.practiceProblems} problems</h2>
          <p className="muted">Practice is attached only where the syllabus already stores a problem and answer.</p>
        </article>
        <article className="card">
          <p className="kicker">Lectures</p>
          <h2>{stats.lectures} full lecture</h2>
          <p className="muted">This product does not promise full lecture notes. It schedules the material that exists.</p>
        </article>
      </section>

      <PlanForm />

      <section className="card" style={{ margin: '24px 0 40px' }}>
        <p className="kicker">What you get</p>
        <h2>Free preview, then a paid download</h2>
        <ul>
          <li>Immediate Week 1 plan and overall roadmap summary, before payment.</li>
          <li>After US$9 Checkout: a printable multi-page PDF and a checklist CSV.</li>
          <li>No accounts, no subscription, and no AI generation.</li>
        </ul>
        <p className="muted">{REFUND_COPY}</p>
      </section>
    </>
  );
}
