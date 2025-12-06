export type PracticeProblem = {
  question: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  answer: string;
};

export type Topic = {
  id: string;
  title: string;
  sources: string[];
  academicStandard: string;
  engineersTranslation: string;
  pythonImplementation?: string;
  sqlContext?: string;
  lecture: string;
  practiceProblems: PracticeProblem[];
};

export type Unit = {
  id:string;
  title: string;
  unitNumber: number;
  description: string;
  topics: Topic[];
};

export type Syllabus = Unit[];
