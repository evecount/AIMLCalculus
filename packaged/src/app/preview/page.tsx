import { PlanForm } from '@/components/PlanForm';
import { REFUND_COPY } from '@/lib/constants';
import { parsePlanInput, planQuery } from '@/lib/plan-input';
import { buildStudyPlan } from '@/lib/sequencer';

export default async function PreviewPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const raw = await searchParams;
  let input;
  try {
    input = parsePlanInput({
      goal: typeof raw.goal === 'string' ? raw.goal : '',
      level: typeof raw.level === 'string' ? raw.level : '',
      weeks: typeof raw.weeks === 'string' ? raw.weeks : '',
      hoursPerWeek: typeof raw.hoursPerWeek === 'string' ? raw.hoursPerWeek : '',
    });
  } catch (error) {
    return (
      <section className="hero">
        <h1>Check your plan choices</h1>
        <div className="error">{error instanceof Error ? error.message : 'Invalid plan input.'}</div>
        <PlanForm />
      </section>
    );
  }

  const plan = buildStudyPlan(input);
  const week1 = plan.weeks[0];
  const paymentsReady = Boolean(process.env.STRIPE_SECRET_KEY?.trim());

  return (
    <>
      <section className="hero">
        <p className="kicker">Free preview</p>
        <h1>Week 1 and your roadmap</h1>
        <p>
          {plan.goalLabel} · {plan.levelLabel} · {plan.input.weeks} weeks · {plan.input.hoursPerWeek} hours/week
        </p>
      </section>

      <section className="grid grid-3" style={{ marginBottom: 20 }}>
        <article className="card">
          <p className="kicker">Scheduled</p>
          <h2>
            {plan.scheduledTopicCount} / {plan.totalTopicsInSyllabus} topics
          </h2>
        </article>
        <article className="card">
          <p className="kicker">Practice in this plan</p>
          <h2>{plan.practiceProblemCount} problems</h2>
        </article>
        <article className="card">
          <p className="kicker">Time budget</p>
          <h2>{Math.round(plan.totalMinutesBudget / 60)} hours</h2>
        </article>
      </section>

      <section className="card" style={{ marginBottom: 20 }}>
        <p className="kicker">Roadmap summary</p>
        <h2>Units in prerequisite order</h2>
        <table>
          <thead>
            <tr>
              <th>Unit</th>
              <th>Scheduled</th>
              <th>Weeks</th>
            </tr>
          </thead>
          <tbody>
            {plan.roadmap.map((unit) => (
              <tr key={unit.unitNumber}>
                <td>
                  {unit.unitNumber}. {unit.title}
                </td>
                <td>
                  {unit.scheduledCount} / {unit.topicCount}
                </td>
                <td>{unit.weeks.length ? unit.weeks.join(', ') : '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <ul>
          {plan.notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      </section>

      <section className="card" style={{ marginBottom: 20 }}>
        <p className="kicker">Week 1 full plan</p>
        <h2>{week1.title}</h2>
        <p className="muted">
          {week1.focus} · {week1.minutesPlanned} planned minutes
        </p>
        {week1.topics.map((topic) => (
          <article className="topic" key={`${topic.id}-${topic.review ? 'review' : 'study'}`}>
            <h3>
              {topic.id} {topic.title}
            </h3>
            <p>
              <span className="pill">Unit {topic.unitNumber}</span>
              <span className="pill">{topic.estimatedMinutes} min</span>
              {topic.review ? <span className="pill">Review</span> : null}
            </p>
            <p>
              <strong>Academic explanation. </strong>
              {topic.academicStandard}
            </p>
            <p>
              <strong>Why this matters for ML. </strong>
              {topic.engineersTranslation}
            </p>
            {topic.lecture ? (
              <p>
                <strong>Lecture. </strong>
                {topic.lecture}
              </p>
            ) : null}
            {topic.practiceProblems.length > 0 ? (
              <div>
                <strong>Practice</strong>
                <ol>
                  {topic.practiceProblems.map((problem) => (
                    <li key={problem.question}>
                      [{problem.difficulty}] {problem.question}
                      <div className="muted">Answer: {problem.answer}</div>
                    </li>
                  ))}
                </ol>
              </div>
            ) : (
              <p className="muted">No practice problems are stored for this topic yet.</p>
            )}
          </article>
        ))}
      </section>

      <section className="card lock" style={{ marginBottom: 20 }}>
        <p className="kicker">Paid download · US$9 one-time</p>
        <h2>Unlock the remaining weeks as a printable PDF and checklist CSV</h2>
        <p>
          Weeks 2–{plan.input.weeks} stay summarized here. After payment you can download the full multi-page study plan
          and a checklist CSV immediately.
        </p>
        {plan.weeks.slice(1).map((week) => (
          <p key={week.week}>
            <strong>{week.title}.</strong> {week.topics.length} topic{week.topics.length === 1 ? '' : 's'} · {week.focus}
          </p>
        ))}
        {paymentsReady ? (
          <form action="/api/checkout" method="post">
            <input type="hidden" name="goal" value={input.goal} />
            <input type="hidden" name="level" value={input.level} />
            <input type="hidden" name="weeks" value={input.weeks} />
            <input type="hidden" name="hoursPerWeek" value={input.hoursPerWeek} />
            <div className="actions">
              <button type="submit">Pay US$9 and download</button>
            </div>
          </form>
        ) : (
          <div className="notice">
            Checkout is ready in the app, and live payment starts as soon as STRIPE_SECRET_KEY is added. The free preview
            stays available.
          </div>
        )}
        <div className="actions">
          <a className="button secondary" href={`/?${planQuery(input)}`}>
            Change choices
          </a>
        </div>
        <p className="muted">{REFUND_COPY}</p>
      </section>
    </>
  );
}
