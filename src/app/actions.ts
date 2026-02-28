'use server';

import { generateOptimalGamingMousePlan } from '@/ai/flows/optimal-gaming-mouse-plan-generation';
import type { AIResponse } from '@/lib/types';

export async function getPurchasePlan(
  prompt: string
): Promise<{ data: AIResponse | null; error: string | null }> {
  if (!prompt) {
    return { data: null, error: 'Prompt cannot be empty.' };
  }

  try {
    const result = await generateOptimalGamingMousePlan({ userQuery: prompt });
    return { data: result, error: null };
  } catch (e) {
    console.error(e);
    const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
    return { data: null, error: `Failed to generate plan: ${errorMessage}` };
  }
}
