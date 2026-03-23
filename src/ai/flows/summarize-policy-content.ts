'use server';
/**
 * @fileOverview An AI agent for summarizing policy content.
 *
 * - summarizePolicyContent - A function that handles the policy content summarization process.
 * - SummarizePolicyContentInput - The input type for the summarizePolicyContent function.
 * - SummarizePolicyContentOutput - The return type for the summarizePolicyContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizePolicyContentInputSchema = z.object({
  policyContent: z.string().describe('The full content of the policy document to be summarized.'),
});
export type SummarizePolicyContentInput = z.infer<typeof SummarizePolicyContentInputSchema>;

const SummarizePolicyContentOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the policy content.'),
});
export type SummarizePolicyContentOutput = z.infer<typeof SummarizePolicyContentOutputSchema>;

export async function summarizePolicyContent(input: SummarizePolicyContentInput): Promise<SummarizePolicyContentOutput> {
  return summarizePolicyContentFlow(input);
}

const summarizePolicyPrompt = ai.definePrompt({
  name: 'summarizePolicyPrompt',
  input: {schema: SummarizePolicyContentInputSchema},
  output: {schema: SummarizePolicyContentOutputSchema},
  prompt: `As an HR expert, you need to provide a concise and clear summary of the following policy content.

Policy Content:
---
{{{policyContent}}}
---

Your summary should highlight the core points, key terms, and main implications of the policy, suitable for an overview to employees or quick reference.`,
});

const summarizePolicyContentFlow = ai.defineFlow(
  {
    name: 'summarizePolicyContentFlow',
    inputSchema: SummarizePolicyContentInputSchema,
    outputSchema: SummarizePolicyContentOutputSchema,
  },
  async input => {
    const {output} = await summarizePolicyPrompt(input);
    return output!;
  }
);
