import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { parsePlanInput } from '../src/lib/plan-input';
import { buildStudyPlan, flattenSyllabus, syllabusStats } from '../src/lib/sequencer';

describe('syllabus inventory', () => {
  it('has 10 units, 88 topics, 37 practice problems, and 1 lecture', () => {
    const stats = syllabusStats();
    assert.equal(stats.units, 10);
    assert.equal(stats.topics, 88);
    assert.equal(stats.practiceProblems, 37);
    assert.equal(stats.lectures, 1);
  });
});

describe('deterministic sequencer', () => {
  const input = parsePlanInput({
    goal: 'ml-maths',
    level: 'rusty',
    weeks: 8,
    hoursPerWeek: 6,
  });

  it('is deterministic for the same inputs', () => {
    const a = buildStudyPlan(input);
    const b = buildStudyPlan(input);
    assert.deepEqual(a, b);
  });

  it('orders scheduled topics by prerequisite unit', () => {
    const plan = buildStudyPlan(input);
    const ids = plan.weeks.flatMap((week) => week.topics.filter((topic) => !topic.review).map((topic) => topic.id));
    const catalog = flattenSyllabus();
    const positions = ids.map((id) => catalog.findIndex((topic) => topic.id === id));
    for (let i = 1; i < positions.length; i += 1) {
      assert.ok(positions[i] > positions[i - 1], 'topics must stay in syllabus order');
    }
    const units = plan.weeks.flatMap((week) => week.topics.filter((topic) => !topic.review).map((topic) => topic.unitNumber));
    for (let i = 1; i < units.length; i += 1) {
      assert.ok(units[i] >= units[i - 1]);
    }
  });

  it('allocates every chosen week and fills week 1', () => {
    const plan = buildStudyPlan(input);
    assert.equal(plan.weeks.length, 8);
    assert.ok(plan.weeks[0].topics.length > 0);
    for (const week of plan.weeks) {
      assert.ok(week.topics.length > 0);
    }
  });

  it('attaches ML translations and available practice problems', () => {
    const plan = buildStudyPlan(input);
    const topic = plan.weeks[0].topics[0];
    assert.ok(topic.engineersTranslation.length > 20);
    const withPractice = plan.weeks.flatMap((week) => week.topics).find((item) => item.practiceProblems.length > 0);
    assert.ok(withPractice);
    assert.ok(withPractice?.practiceProblems[0].answer);
  });

  it('fits a small time budget by omitting later topics', () => {
    const tight = buildStudyPlan(
      parsePlanInput({ goal: 'ml-maths', level: 'beginner', weeks: 4, hoursPerWeek: 2 }),
    );
    assert.ok(tight.scheduledTopicCount < 88);
    assert.ok(tight.omittedTopicCount > 0);
    assert.equal(tight.weeks.length, 4);
  });

  it('can schedule the full syllabus when the time budget is large', () => {
    const wide = buildStudyPlan(
      parsePlanInput({ goal: 'ml-maths', level: 'intermediate', weeks: 12, hoursPerWeek: 12 }),
    );
    assert.equal(wide.scheduledTopicCount, 88);
    assert.equal(wide.omittedTopicCount, 0);
  });

  it('puts gradient-descent focus units first', () => {
    const plan = buildStudyPlan(
      parsePlanInput({ goal: 'gradient-descent', level: 'intermediate', weeks: 4, hoursPerWeek: 3 }),
    );
    const firstUnits = plan.weeks[0].topics.map((topic) => topic.unitNumber);
    assert.ok(firstUnits.every((unit) => unit <= 5));
  });
});
