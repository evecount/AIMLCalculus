'use server';

/**
 * @fileOverview Assesses a student's readiness for specific components of the Stanford Math 51 placement exam.
 *
 * - assessExamReadiness - A function that assesses exam readiness.
 * - ExamReadinessInput - The input type for the assessExamReadiness function.
 * - ExamReadinessOutput - The return type for the assessExamReadiness function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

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

const ExamReadinessInputSchema = z.object({
  examComponent: ExamComponentSchema.describe('The specific component of the Stanford Math 51 placement exam to assess readiness for.'),
  studentKnowledge: z.string().describe('A description of the student’s current knowledge and understanding of the exam component.'),
});
export type ExamReadinessInput = z.infer<typeof ExamReadinessInputSchema>;

const ExamReadinessOutputSchema = z.object({
  readinessLevel: z.enum(['Not Ready', 'Needs Review', 'Ready']).describe('The student’s readiness level for the specified exam component.'),
  recommendations: z.string().describe('Specific recommendations for improving readiness, based on the student’s knowledge.'),
});
export type ExamReadinessOutput = z.infer<typeof ExamReadinessOutputSchema>;

export async function assessExamReadiness(input: ExamReadinessInput): Promise<ExamReadinessOutput> {
  return examReadinessFlow(input);
}

const prompt = ai.definePrompt({
  name: 'examReadinessPrompt',
  input: {schema: ExamReadinessInputSchema},
  output: {schema: ExamReadinessOutputSchema},
  prompt: `You are an experienced calculus tutor assessing a student's readiness for the Stanford Math 51 placement exam.

  Based on the student's knowledge, determine their readiness level for the following exam component:
  Exam Component: {{{examComponent}}}

  Student Knowledge: {{{studentKnowledge}}}

  Provide a readiness level of 'Not Ready', 'Needs Review', or 'Ready'. Also, provide specific recommendations for improving their readiness.
  Readiness Level and Recommendations:`, 
});

const examReadinessFlow = ai.defineFlow(
  {
    name: 'examReadinessFlow',
    inputSchema: ExamReadinessInputSchema,
    outputSchema: ExamReadinessOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
