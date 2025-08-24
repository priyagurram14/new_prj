'use server';

/**
 * @fileOverview AI flow for generating aggregated reports and suggestions about medication adherence.
 *
 * - generateAdherenceReport - A function that generates a report on medication adherence and provides suggestions.
 * - AdherenceReportInput - The input type for the generateAdherenceReport function.
 * - AdherenceReportOutput - The return type for the generateAdherenceReport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdherenceReportInputSchema = z.object({
  patientId: z.string().describe('The ID of the patient for whom to generate the report.'),
  adherenceData: z.string().describe('JSON string containing the medication adherence data, including prescriptions, dosages, schedules, and logs.'),
});
export type AdherenceReportInput = z.infer<typeof AdherenceReportInputSchema>;

const AdherenceReportOutputSchema = z.object({
  report: z.string().describe('A detailed report on medication adherence, including statistics, trends, and potential issues.'),
  suggestions: z.string().describe('AI-generated suggestions for improving medication adherence, tailored to the patient.'),
});
export type AdherenceReportOutput = z.infer<typeof AdherenceReportOutputSchema>;

export async function generateAdherenceReport(input: AdherenceReportInput): Promise<AdherenceReportOutput> {
  return generateAdherenceReportFlow(input);
}

const prompt = ai.definePrompt({
  name: 'adherenceReportPrompt',
  input: {schema: AdherenceReportInputSchema},
  output: {schema: AdherenceReportOutputSchema},
  prompt: `You are an AI assistant specialized in analyzing medication adherence data and providing personalized reports and suggestions.

  Analyze the following data for patient ID {{{patientId}}}:
  {{{adherenceData}}}

  Based on this data, generate a comprehensive report that includes:
  - Overall adherence rate.
  - Trends in missed doses (e.g., specific times or days).
  - List of most frequently skipped medications.
  - Potential reasons for non-adherence based on the data provided.

  Also, provide suggestions for improving medication adherence, considering the patient's specific situation.
  The report and suggestions should be clear, concise, and actionable.
  Make sure to include both report and suggestions in the response.

  Format the output as a JSON object with "report" and "suggestions" keys.
  `,
});

const generateAdherenceReportFlow = ai.defineFlow(
  {
    name: 'generateAdherenceReportFlow',
    inputSchema: AdherenceReportInputSchema,
    outputSchema: AdherenceReportOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
