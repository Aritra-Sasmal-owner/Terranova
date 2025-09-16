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

// This tool simulates fetching a real-time environmental alert.
// In a real application, this could connect to a live API.
const getEnvironmentalAlert = ai.defineTool(
  {
    name: 'getEnvironmentalAlert',
    description: 'Gets real-time environmental alerts for the city. Call this to check for urgent issues before suggesting a policy.',
    inputSchema: z.any(),
    outputSchema: z.object({
        alert: z.string().describe("A description of the alert, or 'None' if there are no active alerts."),
    }),
  },
  async () => {
    // Simulate fetching data. Here, we'll randomly generate an alert.
    const alerts = [
      "SEVERE: Unprecedented heatwave detected. Water reserves are critically low.",
      "HIGH: Industrial chemical spill detected in the main river. Water supply is contaminated.",
      "HIGH: Major deforestation event detected near the city, biodiversity is threatened.",
      "MEDIUM: Air quality index has spiked to hazardous levels in industrial zones.",
    ];
    if (Math.random() > 0.66) { // 33% chance of an alert
        return { alert: alerts[Math.floor(Math.random() * alerts.length)] };
    }
    return { alert: 'None' };
  }
);

export async function suggestPolicy(input: SuggestPolicyInput): Promise<SuggestPolicyOutput> {
  return suggestPolicyFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestPolicyPrompt',
  input: {schema: SuggestPolicyInputSchema},
  output: {schema: SuggestPolicyOutputSchema},
  tools: [getEnvironmentalAlert],
  prompt: `You are an AI assistant designed to suggest policy actions to the Mayor of a city in a simulation game called TerraNova.

First, use the getEnvironmentalAlert tool to check for any urgent, real-time environmental events.

If a critical alert exists, your primary goal is to suggest a policy that directly addresses the alert.

If there is no alert, then suggest a policy based on the Mayor's general goals: {{{playerGoals}}}.

Based on the current city metrics and any active alerts, provide a single policy suggestion and describe its likely effects.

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
