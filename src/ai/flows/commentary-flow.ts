'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating AI commentary on the player's choices.
 *
 * - getAiCommentary - A function that generates commentary based on changes in city metrics.
 * - AiCommentaryInput - The input type for the getAiCommentary function.
 * - AiCommentaryOutput - The return type for the getAiCommentary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { CityMetrics } from '@/lib/definitions';

const AiCommentaryInputSchema = z.object({
  previousMetrics: z.custom<CityMetrics>(),
  currentMetrics: z.custom<CityMetrics>(),
  choiceText: z.string().describe("The text of the choice the player just made."),
});
export type AiCommentaryInput = z.infer<typeof AiCommentaryInputSchema>;

const AiCommentaryOutputSchema = z.object({
  commentary: z.string().describe("A short, insightful comment (1-2 sentences) on the effects of the player's last action."),
});
export type AiCommentaryOutput = z.infer<typeof AiCommentaryOutputSchema>;


export async function getAiCommentary(input: AiCommentaryInput): Promise<AiCommentaryOutput> {
  return commentaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'commentaryPrompt',
  input: {schema: AiCommentaryInputSchema},
  output: {schema: AiCommentaryOutputSchema},
  prompt: `You are an AI advisor to the player in the game TerraNova. The player just made a choice, and you need to provide a brief, insightful comment on its consequences.

Player's Choice: "{{choiceText}}"

Analyze the changes between the previous and current city metrics to understand the impact.

Previous Metrics:
{{{JSON.stringify previousMetrics}}}

Current Metrics:
{{{JSON.stringify currentMetrics}}}

Provide a 1-2 sentence commentary. Be neutral and analytical. If there are both positive and negative effects, mention the trade-off.`,
});

const commentaryFlow = ai.defineFlow(
  {
    name: 'commentaryFlow',
    inputSchema: AiCommentaryInputSchema,
    outputSchema: AiCommentaryOutputSchema,
  },
  async input => {
    // Don't generate commentary if metrics haven't changed.
    if (JSON.stringify(input.previousMetrics) === JSON.stringify(input.currentMetrics)) {
        return { commentary: '' };
    }
    const {output} = await prompt(input);
    return output!;
  }
);
