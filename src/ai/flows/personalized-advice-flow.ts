'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating personalized end-of-game advice.
 *
 * - getPersonalizedAdvice - A function that generates advice based on the player's choices.
 * - PersonalizedAdviceInput - The input type for the getPersonalizedAdvice function.
 * - PersonalizedAdviceOutput - The return type for the getPersonalizedAdvice function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedAdviceInputSchema = z.object({
  choiceHistory: z.array(z.string()).describe("An ordered list of the choices the player has made throughout the game."),
});
export type PersonalizedAdviceInput = z.infer<typeof PersonalizedAdviceInputSchema>;

const PersonalizedAdviceOutputSchema = z.object({
  title: z.string().describe("A compelling title for the advice, like 'The Path of the Pragmatist' or 'The Compassionate Guardian'."),
  advice: z.string().describe("A thoughtful, personalized paragraph of advice (3-4 sentences) reflecting the patterns and themes in the player's choices. This should feel like a summary of their unique journey."),
});
export type PersonalizedAdviceOutput = z.infer<typeof PersonalizedAdviceOutputSchema>;


export async function getPersonalizedAdvice(input: PersonalizedAdviceInput): Promise<PersonalizedAdviceOutput> {
  return personalizedAdviceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedAdvicePrompt',
  input: {schema: PersonalizedAdviceInputSchema},
  output: {schema: PersonalizedAdviceOutputSchema},
  prompt: `You are an AI life coach and storyteller in the game TerraNova. The player has just finished the game. Your task is to provide a short, insightful, and personalized piece of advice based on the series of choices they made.

Analyze the player's choice history to identify a core theme or pattern. Are they a risk-taker? A consensus-builder? A pragmatist? A staunch idealist?

Based on this pattern, generate a fitting title for their journey and a paragraph of reflective advice. This should not be generic; it should feel like a direct comment on their specific path.

Player's Choices (in order):
{{#each choiceHistory}}
- {{{this}}}
{{/each}}
`,
});

const personalizedAdviceFlow = ai.defineFlow(
  {
    name: 'personalizedAdviceFlow',
    inputSchema: PersonalizedAdviceInputSchema,
    outputSchema: PersonalizedAdviceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    
    // Add a fallback in case the AI model returns nothing.
    if (!output || !output.title || !output.advice) {
        return {
            title: "The Reflective Path",
            advice: "Your journey was filled with difficult choices. Each one shaped the world in its own way. Reflect on the path you took, the challenges you overcame, and the future you built. Every decision carries a lesson."
        };
    }

    return output;
  }
);
