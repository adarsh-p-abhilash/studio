'use server';

/**
 * @fileOverview This flow uses generative AI to filter and highlight anomalous traffic patterns from network traffic.
 *
 * - filterAnomalousTraffic - A function that filters network traffic and identifies anomalous patterns.
 * - FilterAnomalousTrafficInput - The input type for the filterAnomalousTraffic function.
 * - FilterAnomalousTrafficOutput - The return type for the filterAnomalousTraffic function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FilterAnomalousTrafficInputSchema = z.object({
  networkTrafficData: z
    .string()
    .describe('Captured network traffic data in a standard format like PCAP or a text-based representation.'),
});
export type FilterAnomalousTrafficInput = z.infer<typeof FilterAnomalousTrafficInputSchema>;

const FilterAnomalousTrafficOutputSchema = z.object({
  anomalousTrafficReport: z
    .string()
    .describe('A report highlighting anomalous traffic patterns and potential security threats.'),
});
export type FilterAnomalousTrafficOutput = z.infer<typeof FilterAnomalousTrafficOutputSchema>;

export async function filterAnomalousTraffic(input: FilterAnomalousTrafficInput): Promise<FilterAnomalousTrafficOutput> {
  return filterAnomalousTrafficFlow(input);
}

const prompt = ai.definePrompt({
  name: 'filterAnomalousTrafficPrompt',
  input: {schema: FilterAnomalousTrafficInputSchema},
  output: {schema: FilterAnomalousTrafficOutputSchema},
  prompt: `You are a security analyst tasked with identifying anomalous traffic patterns in network data.
  Analyze the provided network traffic data and generate a report that highlights any unusual or suspicious activity.
  Focus on identifying potential security threats and provide a detailed explanation of why the identified traffic is considered anomalous.

  Network Traffic Data:
  {{networkTrafficData}}
  `,
  config: {
    model: 'googleai/gemini-2.5-flash',
    maxOutputTokens: 800,
  },
});

const filterAnomalousTrafficFlow = ai.defineFlow(
  {
    name: 'filterAnomalousTrafficFlow',
    inputSchema: FilterAnomalousTrafficInputSchema,
    outputSchema: FilterAnomalousTrafficOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
