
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
  choiceHistory: z.string().describe("A newline-separated string of the choices the player has made throughout the game."),
  roleName: z.string().describe("The name of the role the player was playing, e.g., 'Citizen', 'Mayor'."),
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
  prompt: `You are an AI advisor in the game TerraNova, providing a final reflection for the player. Your task is to give personalized advice that directly reflects the specific choices they made during their playthrough as the {{roleName}}.

Analyze the following list of choices the player made. Identify a pattern in their approach (e.g., were they consistently prioritizing people over policy, technology over nature, or taking risky but high-reward paths?).

{{#if (eq roleName "Citizen")}}
The player started as an ordinary citizen concerned about their environment and family. Their choices reflect a journey from individual concern to broader community action. Analyze whether they preferred grassroots organizing, direct confrontation, or working within the system.
{{/if}}

Based on this pattern, generate a fitting title for their journey.

Then, write a paragraph of reflective advice that:
1.  Directly mentions at least one or two of their specific choices.
2.  Explains what these choices say about their decision-making style as a {{roleName}}.
3.  Offers a concluding thought that feels earned and specific to their path, not generic.

Player's Choices (in order):
{{{choiceHistory}}}

Return your response as a valid JSON object with the keys "title" and "advice". Do not include any other text or formatting.
`,
});

const personalizedAdviceFlow = ai.defineFlow(
  {
    name: 'personalizedAdviceFlow',
    inputSchema: PersonalizedAdviceInputSchema,
    outputSchema: PersonalizedAdviceOutputSchema,
  },
  async input => {
    try {
        const {text} = await prompt(input);
        const parsed = JSON.parse(text);

        // Check if the parsed object has the required fields.
        if (parsed && parsed.title && parsed.advice) {
            return parsed;
        }
        
        // This will be reached if parsing is successful but fields are missing.
        console.error("Parsed advice object is missing fields:", parsed);
        return {
            title: "The Unwritten Future",
            advice: "Your journey was unique, marked by challenges and triumphs. Though the path ahead is unclear, the lessons from the past will be your guide. Reflect on what you've learned and carry it forward."
        };
    } catch (error) {
       console.error("Error in personalizedAdviceFlow (parsing or execution):", error);
       // This will be reached if the AI response is not valid JSON or another error occurs.
       return {
            title: "The Unwritten Future",
            advice: "Your journey was unique, marked by challenges and triumphs. Though the path ahead is unclear, the lessons from the past will be your guide. Reflect on what you've learned and carry it forward."
        };
    }
  }
);

