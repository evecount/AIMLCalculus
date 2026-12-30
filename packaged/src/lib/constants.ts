export const PRODUCT_NAME = 'AIMLCalculus Study Plan';
export const PRODUCT_SHORT_NAME = 'AIMLCalculus';
export const PRICE_USD_CENTS = 900;
export const PRICE_CURRENCY = 'usd';
export const DEFAULT_STRIPE_PRICE_ID = 'price_1UsGpIJX7P4FcFtYwuQBoEc5';
export const SUPPORT_EMAIL = 'gwen@evecount.com';
export const REFUND_COPY =
  "Digital downloads are non-refundable once delivered, except in cases of technical error or duplicate charge—email gwen@evecount.com and we'll make it right.";

export const GOALS = [
  {
    id: 'gradient-descent',
    label: 'Understand gradient descent',
    summary: 'Build the derivative and optimisation chain that gradient descent uses.',
  },
  {
    id: 'ml-maths',
    label: 'Prepare for ML maths',
    summary: 'Cover the full 10-unit sequence used as calculus-for-ML foundations.',
  },
  {
    id: 'multivariable-refresh',
    label: 'Refresh multivariable calculus for deep learning',
    summary: 'Refresh rates of change, vectors, and series that deep learning reuses.',
  },
] as const;

export const LEVELS = [
  { id: 'beginner', label: 'Beginner', summary: 'New to this calculus, or starting from first principles.' },
  { id: 'rusty', label: 'Rusty', summary: 'Seen this before, but the details have faded.' },
  { id: 'intermediate', label: 'Intermediate', summary: 'Comfortable with the core ideas and ready to move faster.' },
] as const;

export const DURATIONS = [4, 6, 8, 12] as const;

export type GoalId = (typeof GOALS)[number]['id'];
export type LevelId = (typeof LEVELS)[number]['id'];
export type DurationWeeks = (typeof DURATIONS)[number];

export const GOAL_IDS = GOALS.map((g) => g.id);
export const LEVEL_IDS = LEVELS.map((l) => l.id);
