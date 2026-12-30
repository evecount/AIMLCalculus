import type { StudyPlan } from './sequencer';

function csvEscape(value: string | number | boolean): string {
  const text = String(value);
  if (/[",\n\r]/.test(text)) {
    return `"${text.replace(/"/g, '""')}"`;
  }
  return text;
}

export function buildChecklistCsv(plan: StudyPlan): string {
  const header = [
    'week',
    'topic_id',
    'unit_number',
    'unit_title',
    'topic_title',
    'review',
    'estimated_minutes',
    'practice_problem_count',
    'ml_relevance',
    'done',
  ];
  const rows = [header.join(',')];
  for (const week of plan.weeks) {
    for (const topic of week.topics) {
      rows.push(
        [
          week.week,
          topic.id,
          topic.unitNumber,
          topic.unitTitle,
          topic.title,
          topic.review ? 'yes' : 'no',
          topic.estimatedMinutes,
          topic.practiceProblems.length,
          topic.engineersTranslation,
          '',
        ]
          .map(csvEscape)
          .join(','),
      );
    }
  }
  return `${rows.join('\n')}\n`;
}
