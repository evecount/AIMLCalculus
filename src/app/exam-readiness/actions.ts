'use server';

import { assessExamReadiness, ExamReadinessOutput } from '@/ai/flows/exam-readiness-assessment';
import { z } from 'zod';

const ExamComponentSchema = z.enum([
  'Limits and Continuity',
  'Differentiation: Definition and Basic Derivative Rules',
  'Differentiation: Composite, Implicit, and Inverse Functions',
  'Contextual Applications of Differentiation',
  'Applying Derivatives to Analyze Functions',
  'Integration and Accumulation of Change',
  'Differential Equations',
  'Applications of Integration',
  'Parametric Equations, Polar Coordinates, and Vector-Valued Functions',
  'Infinite Sequences and Series',
]);

const schema = z.object({
  examComponent: ExamComponentSchema,
  studentKnowledge: z.string().min(10, 'Please provide more detail about your knowledge.'),
});

export type FormState = {
  message: string;
  assessment?: ExamReadinessOutput;
};

export async function assessReadiness(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = schema.safeParse({
    examComponent: formData.get('examComponent'),
    studentKnowledge: formData.get('studentKnowledge'),
  });

  if (!validatedFields.success) {
    const errors = validatedFields.error.flatten().fieldErrors;
    const errorMessage = errors.examComponent?.join(', ') || errors.studentKnowledge?.join(', ') || 'Invalid input.';
    return {
      message: errorMessage,
    };
  }

  try {
    const result = await assessExamReadiness(validatedFields.data);
    return {
      message: 'success',
      assessment: result,
    };
  } catch (error) {
    console.error(error);
    return {
      message: 'Failed to assess readiness. Please try again.',
    };
  }
}
