import { parsePlanInput, planQuery } from '@/lib/plan-input';

export default async function CancelPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const raw = await searchParams;
  let previewHref = '/';
  try {
    const input = parsePlanInput({
      goal: typeof raw.goal === 'string' ? raw.goal : '',
      level: typeof raw.level === 'string' ? raw.level : '',
      weeks: typeof raw.weeks === 'string' ? raw.weeks : '',
      hoursPerWeek: typeof raw.hoursPerWeek === 'string' ? raw.hoursPerWeek : '',
    });
    previewHref = `/preview?${planQuery(input)}`;
  } catch {
    previewHref = '/';
  }

  return (
    <section className="hero">
      <p className="kicker">Checkout cancelled</p>
      <h1>No payment was taken</h1>
      <p>Your free Week 1 preview is still available. You can return to Checkout whenever you are ready.</p>
      <div className="actions">
        <a className="button" href={previewHref}>
          Back to preview
        </a>
      </div>
    </section>
  );
}
