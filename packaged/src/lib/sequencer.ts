import { syllabus } from './syllabus';
import type { PracticeProblem, Topic, Unit } from './types';
import type { GoalId, LevelId, PlanInput } from './plan-input';
import { GOALS, LEVELS } from './constants';

export type CatalogTopic = Topic & {
  unitId: string;
  unitNumber: number;
  unitTitle: string;
  unitDescription: string;
};

export type ScheduledTopic = {
  id: string;
  title: string;
  unitId: string;
  unitNumber: number;
  unitTitle: string;
  academicStandard: string;
  engineersTranslation: string;
  lecture: string | null;
  practiceProblems: PracticeProblem[];
  estimatedMinutes: number;
  review: boolean;
};

export type WeekPlan = {
  week: number;
  title: string;
  focus: string;
  minutesBudget: number;
  minutesPlanned: number;
  topics: ScheduledTopic[];
};

export type RoadmapUnit = {
  unitNumber: number;
  title: string;
  description: string;
  topicCount: number;
  scheduledCount: number;
  weeks: number[];
};

export type StudyPlan = {
  input: PlanInput;
  goalLabel: string;
  levelLabel: string;
  totalTopicsInSyllabus: number;
  scheduledTopicCount: number;
  omittedTopicCount: number;
  omittedTopicIds: string[];
  practiceProblemCount: number;
  lectureCount: number;
  totalMinutesBudget: number;
  totalMinutesPlanned: number;
  weeks: WeekPlan[];
  roadmap: RoadmapUnit[];
  notes: string[];
};

const MINUTES_PER_TOPIC: Record<LevelId, number> = {
  beginner: 50,
  rusty: 38,
  intermediate: 28,
};

const MINUTES_PER_PRACTICE: Record<LevelId, number> = {
  beginner: 12,
  rusty: 10,
  intermediate: 8,
};

export function flattenSyllabus(units: Unit[] = syllabus): CatalogTopic[] {
  return units
    .slice()
    .sort((a, b) => a.unitNumber - b.unitNumber)
    .flatMap((unit) =>
      unit.topics.map((topic) => ({
        ...topic,
        unitId: unit.id,
        unitNumber: unit.unitNumber,
        unitTitle: unit.title,
        unitDescription: unit.description,
      })),
    );
}

export function estimateTopicMinutes(topic: Pick<Topic, 'practiceProblems'>, level: LevelId): number {
  return MINUTES_PER_TOPIC[level] + topic.practiceProblems.length * MINUTES_PER_PRACTICE[level];
}

function goalLabel(goal: GoalId): string {
  return GOALS.find((item) => item.id === goal)?.label ?? goal;
}

function levelLabel(level: LevelId): string {
  return LEVELS.find((item) => item.id === level)?.label ?? level;
}

function toScheduled(topic: CatalogTopic, level: LevelId, review: boolean): ScheduledTopic {
  const lecture = topic.lecture.trim();
  return {
    id: topic.id,
    title: topic.title,
    unitId: topic.unitId,
    unitNumber: topic.unitNumber,
    unitTitle: topic.unitTitle,
    academicStandard: topic.academicStandard,
    engineersTranslation: topic.engineersTranslation,
    lecture: lecture.length > 0 ? lecture : null,
    practiceProblems: topic.practiceProblems,
    estimatedMinutes: estimateTopicMinutes(topic, level),
    review,
  };
}

function selectTopics(ordered: CatalogTopic[], input: PlanInput): CatalogTopic[] {
  const budget = input.weeks * input.hoursPerWeek * 60;
  const sequence = ordered;

  const selected: CatalogTopic[] = [];
  let used = 0;
  for (const topic of sequence) {
    const cost = estimateTopicMinutes(topic, input.level);
    if (selected.length > 0 && used + cost > budget) {
      break;
    }
    selected.push(topic);
    used += cost;
  }

  const minimum = Math.min(ordered.length, Math.max(input.weeks, 4));
  if (selected.length < minimum) {
    for (const topic of sequence) {
      if (selected.some((item) => item.id === topic.id)) continue;
      selected.push(topic);
      if (selected.length >= minimum) break;
    }
  }

  return selected;
}

function allocateWeeks(selected: CatalogTopic[], input: PlanInput): WeekPlan[] {
  const weeklyBudget = input.hoursPerWeek * 60;
  const weeks: WeekPlan[] = Array.from({ length: input.weeks }, (_, index) => ({
    week: index + 1,
    title: `Week ${index + 1}`,
    focus: '',
    minutesBudget: weeklyBudget,
    minutesPlanned: 0,
    topics: [],
  }));

  const remaining = selected.slice();
  for (const week of weeks) {
    while (remaining.length > 0) {
      const next = remaining[0];
      const cost = estimateTopicMinutes(next, input.level);
      const wouldOverflow = week.topics.length > 0 && week.minutesPlanned + cost > weeklyBudget;
      const laterWeeks = weeks.length - week.week;
      const mustLeaveForLater = remaining.length <= laterWeeks && week.topics.length > 0;
      if (wouldOverflow || mustLeaveForLater) break;
      remaining.shift();
      const scheduled = toScheduled(next, input.level, false);
      week.topics.push(scheduled);
      week.minutesPlanned += scheduled.estimatedMinutes;
    }
  }

  if (remaining.length > 0) {
    const lastWeek = weeks[weeks.length - 1];
    for (const topic of remaining) {
      const scheduled = toScheduled(topic, input.level, false);
      lastWeek.topics.push(scheduled);
      lastWeek.minutesPlanned += scheduled.estimatedMinutes;
    }
  }

  const reviewPool = selected.length > 0 ? selected : flattenSyllabus().slice(0, input.weeks);
  let reviewIndex = 0;
  for (const week of weeks) {
    if (week.topics.length > 0) continue;
    const source = reviewPool[reviewIndex % reviewPool.length];
    const scheduled = toScheduled(source, input.level, true);
    week.topics.push(scheduled);
    week.minutesPlanned += scheduled.estimatedMinutes;
    reviewIndex += 1;
  }

  for (const week of weeks) {
    const units = [...new Set(week.topics.map((topic) => topic.unitNumber))];
    const titles = [...new Set(week.topics.map((topic) => topic.unitTitle))];
    week.focus = titles.join(' · ') || 'Review';
    week.title = units.length === 1 ? `Week ${week.week}: Unit ${units[0]}` : `Week ${week.week}`;
  }

  return weeks;
}

export function buildStudyPlan(input: PlanInput, units: Unit[] = syllabus): StudyPlan {
  const ordered = flattenSyllabus(units);
  const selected = selectTopics(ordered, input);
  const weeks = allocateWeeks(selected, input);
  const scheduledIds = new Set(selected.map((topic) => topic.id));
  const omitted = ordered.filter((topic) => !scheduledIds.has(topic.id));

  const roadmap: RoadmapUnit[] = units
    .slice()
    .sort((a, b) => a.unitNumber - b.unitNumber)
    .map((unit) => {
      const weeksForUnit = weeks
        .filter((week) => week.topics.some((topic) => topic.unitNumber === unit.unitNumber && !topic.review))
        .map((week) => week.week);
      return {
        unitNumber: unit.unitNumber,
        title: unit.title,
        description: unit.description,
        topicCount: unit.topics.length,
        scheduledCount: unit.topics.filter((topic) => scheduledIds.has(topic.id)).length,
        weeks: weeksForUnit,
      };
    });

  const scheduledTopics = weeks.flatMap((week) => week.topics.filter((topic) => !topic.review));
  const uniqueScheduled = [...new Map(scheduledTopics.map((topic) => [topic.id, topic])).values()];
  const notes = [
    'Topics follow the syllabus unit order so each prerequisite unit comes before the units that depend on it.',
    'Each topic uses the existing academic explanation and plain-English ML translation from the syllabus. This plan does not invent new maths explanations.',
    `The syllabus currently includes ${ordered.length} topics, ${ordered.reduce((sum, topic) => sum + topic.practiceProblems.length, 0)} practice problems, and ${ordered.filter((topic) => topic.lecture.trim()).length} full lecture.`,
  ];
  if (omitted.length > 0) {
    notes.push(
      `Your time budget covers ${uniqueScheduled.length} of ${ordered.length} topics. Later topics stay listed on the roadmap as not scheduled.`,
    );
  }
  if (input.goal === 'gradient-descent') {
    notes.push(
      'This goal uses the same prerequisite order, with extra attention on the derivative and optimisation units that gradient descent depends on.',
    );
  } else if (input.goal === 'multivariable-refresh') {
    notes.push(
      'This goal keeps prerequisite unit order and highlights rates of change, vectors, and series that deep learning reuses.',
    );
  }

  return {
    input,
    goalLabel: goalLabel(input.goal),
    levelLabel: levelLabel(input.level),
    totalTopicsInSyllabus: ordered.length,
    scheduledTopicCount: uniqueScheduled.length,
    omittedTopicCount: omitted.length,
    omittedTopicIds: omitted.map((topic) => topic.id),
    practiceProblemCount: uniqueScheduled.reduce((sum, topic) => sum + topic.practiceProblems.length, 0),
    lectureCount: uniqueScheduled.filter((topic) => topic.lecture).length,
    totalMinutesBudget: input.weeks * input.hoursPerWeek * 60,
    totalMinutesPlanned: weeks.reduce((sum, week) => sum + week.minutesPlanned, 0),
    weeks,
    roadmap,
    notes,
  };
}

export function syllabusStats(units: Unit[] = syllabus) {
  const topics = flattenSyllabus(units);
  return {
    units: units.length,
    topics: topics.length,
    practiceProblems: topics.reduce((sum, topic) => sum + topic.practiceProblems.length, 0),
    lectures: topics.filter((topic) => topic.lecture.trim().length > 0).length,
  };
}
