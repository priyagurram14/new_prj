// medication-adherence-insights.ts
'use server';
/**
 * @fileOverview A medication adherence insights AI agent for doctors.
 *
 * - getMedicationAdherenceInsights - A function that provides insights on a patient's medication adherence.
 * - MedicationAdherenceInsightsInput - The input type for the getMedicationAdherenceInsights function.
 * - MedicationAdherenceInsightsOutput - The return type for the getMedicationAdherenceInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MedicationAdherenceInsightsInputSchema = z.object({
  patientId: z.string().describe('The ID of the patient to analyze.'),
  timePeriod: z.string().describe('The time period to analyze (e.g., last month, last 3 months, last year).'),
});
export type MedicationAdherenceInsightsInput = z.infer<typeof MedicationAdherenceInsightsInputSchema>;

const MedicationAdherenceInsightsOutputSchema = z.object({
  adherenceSummary: z.string().describe('A summary of the patient\'s medication adherence over the specified time period.'),
  missedDosesTrend: z.string().describe('Trends in missed doses by day/time.'),
  mostSkippedMedicines: z.string().describe('The medicines that are most frequently skipped by the patient.'),
  suggestedPrescriptionAdjustments: z.string().describe('AI-generated suggestions for adjusting the patient\'s prescriptions to improve adherence.'),
});
export type MedicationAdherenceInsightsOutput = z.infer<typeof MedicationAdherenceInsightsOutputSchema>;

export async function getMedicationAdherenceInsights(input: MedicationAdherenceInsightsInput): Promise<MedicationAdherenceInsightsOutput> {
  return medicationAdherenceInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'medicationAdherenceInsightsPrompt',
  input: {schema: MedicationAdherenceInsightsInputSchema},
  output: {schema: MedicationAdherenceInsightsOutputSchema},
  prompt: `You are an AI assistant for doctors, providing insights into patient medication adherence.

You will analyze the patient's medication adherence data for the specified time period and provide a summary of their adherence, trends in missed doses, the medicines they skip most often, and suggestions for adjusting their prescriptions to improve adherence.

Patient ID: {{{patientId}}}
Time Period: {{{timePeriod}}}

Analyze the available data and provide the following:

Adherence Summary: A concise summary of the patient's medication adherence over the specified time period.
Missed Doses Trend: Describe any trends in missed doses by day/time.
Most Skipped Medicines: List the medicines that are most frequently skipped by the patient.
Suggested Prescription Adjustments: Provide AI-generated suggestions for adjusting the patient's prescriptions to improve adherence. Consider factors like dosage, frequency, and time of day.

Ensure your suggestions are safe, practical, and evidence-based.
`,
});

const medicationAdherenceInsightsFlow = ai.defineFlow(
  {
    name: 'medicationAdherenceInsightsFlow',
    inputSchema: MedicationAdherenceInsightsInputSchema,
    outputSchema: MedicationAdherenceInsightsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
