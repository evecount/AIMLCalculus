'use server';

import { generateLecture as generateLectureFlow, GenerateLectureInput } from '@/ai/flows/generate-lecture';

export async function generateLecture(input: GenerateLectureInput) {
    try {
        const result = await generateLectureFlow(input);
        return { success: true, lecture: result.lecture };
    } catch (error) {
        console.error('Error generating lecture:', error);
        return { success: false, error: 'Failed to generate lecture. Please try again.' };
    }
}
