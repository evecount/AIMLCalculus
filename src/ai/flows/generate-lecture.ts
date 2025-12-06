'use server';

/**
 * @fileOverview A Genkit flow for generating a lecture for a specific calculus topic.
 *
 * - `generateLecture`: A function that generates a lecture.
 * - `GenerateLectureInput`: The input type for the `generateLecture` function.
 * - `GenerateLectureOutput`: The output type for the `generateLecture` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateLectureInputSchema = z.object({
  topicTitle: z.string().describe('The title of the calculus topic.'),
  topicDescription: z.string().describe('A brief description of the topic.'),
});
export type GenerateLectureInput = z.infer<typeof GenerateLectureInputSchema>;

const GenerateLectureOutputSchema = z.object({
  lecture: z.string().describe('A lecture explaining the calculus topic to a beginner student.'),
});
export type GenerateLectureOutput = z.infer<typeof GenerateLectureOutputSchema>;

export async function generateLecture(
  input: GenerateLectureInput
): Promise<GenerateLectureOutput> {
  return generateLectureFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateLecturePrompt',
  input: {schema: GenerateLectureInputSchema},
  output: {schema: GenerateLectureOutputSchema},
  prompt: `You are a university professor teaching calculus to a beginner student who hasn't done math in a long time. Your tone should be encouraging, clear, and break down complex concepts into simple, understandable parts using real-world analogies where possible.

  Generate a lecture for the following topic. Start with a friendly introduction.

  Topic: {{{topicTitle}}}
  Description: {{{topicDescription}}}`,
});

const generateLectureFlow = ai.defineFlow(
  {
    name: 'generateLectureFlow',
    inputSchema: GenerateLectureInputSchema,
    outputSchema: GenerateLectureOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
