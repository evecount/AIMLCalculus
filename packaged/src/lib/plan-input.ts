import {
  DURATIONS,
  GOAL_IDS,
  LEVEL_IDS,
  type DurationWeeks,
  type GoalId,
  type LevelId,
} from './constants';

export type { DurationWeeks, GoalId, LevelId };

export type PlanInput = {
  goal: GoalId;
  level: LevelId;
  weeks: DurationWeeks;
  hoursPerWeek: number;
};

export function parsePlanInput(raw: {
  goal?: string | null;
  level?: string | null;
  weeks?: string | number | null;
  hoursPerWeek?: string | number | null;
}): PlanInput {
  const goal = String(raw.goal ?? '');
  const level = String(raw.level ?? '');
  const weeks = Number(raw.weeks);
  const hoursPerWeek = Number(raw.hoursPerWeek);

  if (!GOAL_IDS.includes(goal as GoalId)) {
    throw new Error('Choose a study goal.');
  }
  if (!LEVEL_IDS.includes(level as LevelId)) {
    throw new Error('Choose your current level.');
  }
  if (!DURATIONS.includes(weeks as DurationWeeks)) {
    throw new Error('Choose a duration of 4, 6, 8, or 12 weeks.');
  }
  if (!Number.isInteger(hoursPerWeek) || hoursPerWeek < 1 || hoursPerWeek > 20) {
    throw new Error('Hours per week must be a whole number from 1 to 20.');
  }

  return {
    goal: goal as GoalId,
    level: level as LevelId,
    weeks: weeks as DurationWeeks,
    hoursPerWeek,
  };
}

export function planQuery(input: PlanInput): string {
  const params = new URLSearchParams({
    goal: input.goal,
    level: input.level,
    weeks: String(input.weeks),
    hoursPerWeek: String(input.hoursPerWeek),
  });
  return params.toString();
}
