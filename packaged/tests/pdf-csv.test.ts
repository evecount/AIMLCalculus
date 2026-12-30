import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { buildChecklistCsv } from '../src/lib/csv';
import { parsePlanInput } from '../src/lib/plan-input';
import { buildStudyPlanPdf } from '../src/lib/pdf';
import { buildStudyPlan } from '../src/lib/sequencer';

function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let quoted = false;
  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    if (quoted) {
      if (char === '"' && text[i + 1] === '"') {
        field += '"';
        i += 1;
      } else if (char === '"') {
        quoted = false;
      } else {
        field += char;
      }
    } else if (char === '"') {
      quoted = true;
    } else if (char === ',') {
      row.push(field);
      field = '';
    } else if (char === '\n') {
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else if (char !== '\r') {
      field += char;
    }
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  return rows.filter((item) => item.some((value) => value.length > 0));
}

describe('PDF and CSV generation', () => {
  const plan = buildStudyPlan(
    parsePlanInput({ goal: 'gradient-descent', level: 'beginner', weeks: 6, hoursPerWeek: 5 }),
  );

  it('builds a checklist CSV with one row per scheduled topic', () => {
    const csv = buildChecklistCsv(plan);
    const records = parseCsv(csv);
    assert.deepEqual(records[0], [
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
    ]);
    const topicCount = plan.weeks.reduce((sum, week) => sum + week.topics.length, 0);
    assert.equal(records.length, topicCount + 1);
    assert.match(csv, /gradient|loss|limit|derivative/i);
  });

  it('builds a multi-page PDF', async () => {
    const pdf = await buildStudyPlanPdf(plan);
    assert.equal(pdf.subarray(0, 4).toString(), '%PDF');
    assert.ok(pdf.length > 2000);
    const text = pdf.toString('latin1');
    assert.match(text, /\/Type\s*\/Page/);
    const pages = text.match(/\/Type\s*\/Page[^s]/g) ?? [];
    assert.ok(pages.length >= 3, `expected multiple pages, got ${pages.length}`);
  });
});
