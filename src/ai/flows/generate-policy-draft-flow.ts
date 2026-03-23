'use server';
/**
 * @fileOverview An AI agent that helps HR users generate initial policy drafts.
 *
 * - generatePolicyDraft - A function that generates a policy draft based on provided keywords or topics.
 * - GeneratePolicyDraftInput - The input type for the generatePolicyDraft function.
 * - GeneratePolicyDraftOutput - The return type for the generatePolicyDraft function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePolicyDraftInputSchema = z.object({
  keywords: z
    .string()
    .describe(
      'Keywords or topics that describe the policy to be drafted. Examples: \"remote work policy\", \"code of conduct for employees\", \"leave of absence guidelines\".'
    ),
});
export type GeneratePolicyDraftInput = z.infer<typeof GeneratePolicyDraftInputSchema>;

const GeneratePolicyDraftOutputSchema = z.object({
  draftPolicy: z.string().describe('The generated draft of the HR policy.'),
});
export type GeneratePolicyDraftOutput = z.infer<typeof GeneratePolicyDraftOutputSchema>;

export async function generatePolicyDraft(
  input: GeneratePolicyDraftInput
): Promise<GeneratePolicyDraftOutput> {
  return generatePolicyDraftFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePolicyDraftPrompt',
  input: {schema: GeneratePolicyDraftInputSchema},
  output: {schema: GeneratePolicyDraftOutputSchema},
  prompt: `You are an expert HR policy writer. Your task is to generate a comprehensive and professional policy draft based on the keywords or topics provided by the user.

The policy should be well-structured, clear, and address common considerations for the given topic. Use a formal and authoritative tone.

Keywords/Topics: {{{keywords}}}`,
});

const generatePolicyDraftFlow = ai.defineFlow(
  {
    name: 'generatePolicyDraftFlow',
    inputSchema: GeneratePolicyDraftInputSchema,
    outputSchema: GeneratePolicyDraftOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
