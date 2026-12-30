import { DURATIONS, GOALS, LEVELS } from '@/lib/constants';

export function PlanForm({
  action = '/preview',
  submitLabel = 'Preview Week 1 free',
}: {
  action?: string;
  submitLabel?: string;
}) {
  return (
    <form className="card" action={action} method="get">
      <p className="kicker">Build your plan</p>
      <h2>Four choices, then a deterministic sequence</h2>
      <p className="muted">
        The sequencer orders the existing 88 syllabus topics by unit, fits them to your weekly hours, and attaches each
        topic&apos;s stored ML translation and practice problems.
      </p>

      <div className="choice">
        <strong>Goal</strong>
        {GOALS.map((goal, index) => (
          <label key={goal.id}>
            <input type="radio" name="goal" value={goal.id} defaultChecked={index === 0} required />
            <span>
              <strong>{goal.label}</strong>
              <br />
              <span className="muted">{goal.summary}</span>
            </span>
          </label>
        ))}
      </div>

      <div className="choice" style={{ marginTop: 16 }}>
        <strong>Current level</strong>
        {LEVELS.map((level, index) => (
          <label key={level.id}>
            <input type="radio" name="level" value={level.id} defaultChecked={index === 1} required />
            <span>
              <strong>{level.label}</strong>
              <br />
              <span className="muted">{level.summary}</span>
            </span>
          </label>
        ))}
      </div>

      <label htmlFor="weeks">Duration</label>
      <select id="weeks" name="weeks" defaultValue="8">
        {DURATIONS.map((weeks) => (
          <option key={weeks} value={weeks}>
            {weeks} weeks
          </option>
        ))}
      </select>

      <label htmlFor="hoursPerWeek">Hours per week</label>
      <input id="hoursPerWeek" name="hoursPerWeek" type="number" min={1} max={20} defaultValue={5} required />

      <div className="actions">
        <button type="submit">{submitLabel}</button>
      </div>
    </form>
  );
}
