"use server";

import { suggestPolicy } from "@/ai/flows/policy-suggestion-tool";
import type { SuggestPolicyInput } from "@/ai/flows/policy-suggestion-tool";
import { getAiCommentary } from "@/ai/flows/commentary-flow";
import type { AiCommentaryInput } from "@/ai/flows/commentary-flow";
import { getPersonalizedAdvice } from "@/ai/flows/personalized-advice-flow";
import type { PersonalizedAdviceInput } from "@/ai/flows/personalized-advice-flow";

export async function getPolicySuggestion(input: SuggestPolicyInput) {
  try {
    const result = await suggestPolicy(input);
    return { success: true, data: result };
  } catch (error) {
    console.error("Error getting policy suggestion:", error);
    return { success: false, error: "Failed to get policy suggestion." };
  }
}

export async function fetchAiCommentary(input: AiCommentaryInput) {
    try {
        const result = await getAiCommentary(input);
        return { success: true, data: result };
    } catch (error) {
        console.error("Error getting AI commentary:", error);
        return { success: false, error: "Failed to get AI commentary." };
    }
}

// The component sends `PersonalizedAdviceInput` which is `{ choiceHistory: string[] }`
export async function fetchPersonalizedAdvice(input: { choiceHistory: string[] }) {
    try {
        // The AI flow now expects a single string. We'll format it here.
        const choiceHistoryAsString = input.choiceHistory.map(choice => `- ${choice}`).join("\n");
        const result = await getPersonalizedAdvice({ choiceHistory: choiceHistoryAsString });
        return { success: true, data: result };
    } catch (error) {
        console.error("Error getting personalized advice:", error);
        return { success: false, error: "Failed to get personalized advice." };
    }
}
