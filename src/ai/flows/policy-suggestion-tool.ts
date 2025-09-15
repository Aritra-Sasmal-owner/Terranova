'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting policy actions to the Mayor in the TerraNova game.
 *
 * - suggestPolicy - A function that suggests policy actions based on the current game state and player goals.
 * - SuggestPolicyInput - The input type for the suggestPolicy function.
 * - SuggestPolicyOutput - The return type for the suggestPolicy function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestPolicyInputSchema = z.object({
  cityMetrics: z
    .object({
      population: z.number().describe('The current population of the city.'),
      pollution: z.number().describe('The current pollution level of the city.'),
      resources: z.number().describe('The available resources in the city.'),
      happiness: z.number().describe('The overall happiness level of the citizens.'),
      biodiversity: z.number().describe('The biodiversity level in the city.'),
      waterSupply: z.number().describe('The current water supply level.'),
      climateStability: z.number().describe('The climate stability of the city.'),
      healthcareCost: z.number().describe('The cost of healthcare in the city'),
    })
    .describe('The current metrics of the city.'),
  playerGoals: z
    .string()
    .describe(
      'The player goals are comma separated such as: reduce pollution,increase happiness'
    ),
});
export type SuggestPolicyInput = z.infer<typeof SuggestPolicyInputSchema>;

const SuggestPolicyOutputSchema = z.object({
  policySuggestion: z.string().describe('The suggested policy action for the mayor.'),
  likelyEffects: z
    .string()
    .describe('A description of the likely effects of the suggested policy.'),
});
export type SuggestPolicyOutput = z.infer<typeof SuggestPolicyOutputSchema>;

export async function suggestPolicy(input: SuggestPolicyInput): Promise<SuggestPolicyOutput> {
  return suggestPolicyFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestPolicyPrompt',
  input: {schema: SuggestPolicyInputSchema},
  output: {schema: SuggestPolicyOutputSchema},
  prompt: `You are an AI assistant designed to suggest policy actions to the Mayor of a city in a simulation game called TerraNova.

The Mayor's goals are: {{{playerGoals}}}.

Based on the current city metrics, provide a single policy suggestion and describe its likely effects.

City Metrics:
Population: {{{cityMetrics.population}}}
Pollution: {{{cityMetrics.pollution}}}
Resources: {{{cityMetrics.resources}}}
Happiness: {{{cityMetrics.happiness}}}
Biodiversity: {{{cityMetrics.biodiversity}}}
Water Supply: {{{cityMetrics.waterSupply}}}
Climate Stability: {{{cityMetrics.climateStability}}}
Healthcare Cost: {{{cityMetrics.healthcareCost}}}

Policy Suggestion:`,
});

const suggestPolicyFlow = ai.defineFlow(
  {
    name: 'suggestPolicyFlow',
    inputSchema: SuggestPolicyInputSchema,
    outputSchema: SuggestPolicyOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
