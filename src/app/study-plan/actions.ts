'use server';

import { generatePersonalizedStudyPlan } from '@/ai/flows/personalized-study-plan';
import { z } from 'zod';

const schema = z.object({
  courseObjectives: z.string().min(10, 'Please provide more detailed objectives.'),
});

export type FormState = {
  message: string;
  studyPlan?: string;
};

export async function generatePlan(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = schema.safeParse({
    courseObjectives: formData.get('courseObjectives'),
  });

  if (!validatedFields.success) {
    return {
      message: validatedFields.error.flatten().fieldErrors.courseObjectives?.join(', ') || 'Invalid input.',
    };
  }

  try {
    const result = await generatePersonalizedStudyPlan({ courseObjectives: validatedFields.data.courseObjectives });
    return {
      message: 'success',
      studyPlan: result.studyPlan,
    };
  } catch (error) {
    console.error(error);
    return {
      message: 'Failed to generate study plan. Please try again.',
    };
  }
}
