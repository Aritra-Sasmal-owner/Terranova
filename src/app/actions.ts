"use server";

import { suggestPolicy } from "@/ai/flows/policy-suggestion-tool";
import type { SuggestPolicyInput } from "@/ai/flows/policy-suggestion-tool";
import { narrateStory } from "@/ai/flows/narrator-flow";

export async function getPolicySuggestion(input: SuggestPolicyInput) {
  try {
    const result = await suggestPolicy(input);
    return { success: true, data: result };
  } catch (error) {
    console.error("Error getting policy suggestion:", error);
    return { success: false, error: "Failed to get policy suggestion." };
  }
}

export async function getNarratedStory(text: string) {
  try {
    const result = await narrateStory(text);
    return { success: true, data: result };
  } catch (error) {
    console.error("Error getting story narration:", error);
    return { success: false, error: "Failed to get story narration." };
  }
}
