export type PracticeProblem = {
  question: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  answer: string;
};

export type Topic = {
  id: string;
  title: string;
  sources: string[];
  practiceProblems: PracticeProblem[];
  academicStandard: string;
  engineersTranslation: string;
};

export type Unit = {
  id: string;
  title: string;
  unitNumber: number;
  description: string;
  topics: Topic[];
};

export type Syllabus = Unit[];
