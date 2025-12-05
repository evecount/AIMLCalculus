'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating a personalized study plan based on course objectives.
 *
 * The flow takes course objectives as input and returns a personalized study plan as output.
 * - `generatePersonalizedStudyPlan`: A function that generates a personalized study plan.
 * - `PersonalizedStudyPlanInput`: The input type for the `generatePersonalizedStudyPlan` function.
 * - `PersonalizedStudyPlanOutput`: The output type for the `generatePersonalizedStudyPlan` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedStudyPlanInputSchema = z.object({
  courseObjectives: z
    .string()
    .describe(
      'A description of the course objectives that the study plan should be tailored to.'
    ),
});
export type PersonalizedStudyPlanInput = z.infer<typeof PersonalizedStudyPlanInputSchema>;

const PersonalizedStudyPlanOutputSchema = z.object({
  studyPlan: z
    .string()
    .describe(
      'A personalized study plan tailored to the provided course objectives.'
    ),
});
export type PersonalizedStudyPlanOutput = z.infer<typeof PersonalizedStudyPlanOutputSchema>;

export async function generatePersonalizedStudyPlan(
  input: PersonalizedStudyPlanInput
): Promise<PersonalizedStudyPlanOutput> {
  return personalizedStudyPlanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedStudyPlanPrompt',
  input: {schema: PersonalizedStudyPlanInputSchema},
  output: {schema: PersonalizedStudyPlanOutputSchema},
  prompt: `You are an expert tutor specializing in creating personalized study plans.

  Based on the provided course objectives, create a detailed and effective study plan that will help the student achieve their goals.

  Course Objectives: {{{courseObjectives}}}`,
});

const personalizedStudyPlanFlow = ai.defineFlow(
  {
    name: 'personalizedStudyPlanFlow',
    inputSchema: PersonalizedStudyPlanInputSchema,
    outputSchema: PersonalizedStudyPlanOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
