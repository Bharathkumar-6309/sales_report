'use server';

import {
  generateExecutiveSummary,
  type GenerateExecutiveSummaryInput,
} from '@/ai/flows/generate-executive-summary';

export async function generateInsightsAction(
  input: GenerateExecutiveSummaryInput
) {
  try {
    const output = await generateExecutiveSummary(input);
    return {
      success: true,
      summary: output.executiveSummary,
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      error: 'Failed to generate insights. Please try again.',
    };
  }
}
