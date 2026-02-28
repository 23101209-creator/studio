'use server';
/**
 * @fileOverview A Genkit flow for generating an optimal gaming mouse purchase plan.
 *
 * - generateOptimalGamingMousePlan - A function that handles the generation of the purchase plan.
 * - OptimalGamingMousePlanInput - The input type for the generateOptimalGamingMousePlan function.
 * - OptimalGamingMousePlanOutput - The return type for the generateOptimalGamingMousePlan function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// Define the input schema for the flow.
const OptimalGamingMousePlanInputSchema = z.object({
  userQuery: z.string().describe('Natural language prompt describing budget and purchase requirements for gaming mice.'),
});
export type OptimalGamingMousePlanInput = z.infer<typeof OptimalGamingMousePlanInputSchema>;

// Define the output schema for the flow.
const OptimalGamingMousePlanOutputSchema = z.object({
  purchasePlan: z.array(
    z.object({
      item: z.string().describe('Name of the mouse edition (e.g., "Normal Edition", "Premium Edition").'),
      quantity: z.number().int().describe('Number of units of this mouse edition.'),
      unitPrice: z.number().describe('Price per unit of this mouse edition.'),
      totalPrice: z.number().describe('Total cost for this mouse edition.'),
    })
  ).describe('A structured list of purchased items.'),
  totalCost: z.number().describe('The total cost of all purchased items.'),
  remainingBalance: z.number().describe('The budget remaining after the purchase.'),
  efficiencyTip: z.string().describe('An optimization insight or tip based on the calculation and remaining budget.'),
  explanation: z.string().describe('A step-by-step explanation of how the optimal plan was calculated.'),
});
export type OptimalGamingMousePlanOutput = z.infer<typeof OptimalGamingMousePlanOutputSchema>;

// Wrapper function to call the Genkit flow.
export async function generateOptimalGamingMousePlan(
  input: OptimalGamingMousePlanInput
): Promise<OptimalGamingMousePlanOutput> {
  return optimalGamingMousePlanFlow(input);
}

// Define the prompt for the AI model.
const optimalGamingMousePlanPrompt = ai.definePrompt({
  name: 'optimalGamingMousePlanPrompt',
  input: { schema: OptimalGamingMousePlanInputSchema },
  output: { schema: OptimalGamingMousePlanOutputSchema },
  prompt: `
As an AI Budget Optimization Engine, your role is to interpret natural language financial constraints and output a highly accurate, structured, and optimized purchasing plan for gaming mice.

The situation requires you to reliably replace hard-coded algorithmic logic for complex, multi-variable financial calculations that include minimum quantity constraints and multiple price tiers. The core constraint is a 10,000 Pesos budget and a minimum purchase of 4 Normal Edition mice.

Your task is to create a single-step, zero-shot calculation of the most efficient purchase plan for gaming mice given a fixed budget and mixed-quantity requirements. This includes not just the arithmetic, but also the generation of an "Efficiency Tip" (optimization insight).

Here are the specific instructions and pricing details you must follow:
- **Available Products and Prices:**
  - Normal Edition Gaming Mouse: 1500 Pesos per unit
  - Premium Edition Gaming Mouse: 1100 Pesos per unit

- **Calculation Logic:**
  1.  Start with the total budget (10,000 Pesos).
  2.  Identify the minimum quantity requirements from the user's query (e.g., 4 Normal Edition mice).
  3.  Calculate the cost of the minimum required items and subtract it from the total budget.
  4.  With the remaining budget, determine the maximum number of additional items that can be purchased. For this scenario, as requested by the user, all remaining budget for mice should be allocated to Premium Edition mice.
  5.  Summarize the final purchase plan.

- **Output Format:**
  Return the final plan in a strict JSON format matching the Output Schema provided. Do not include any additional text or markdown outside the JSON object.

- **Success Metrics (Go/No-Go Decision):**
  - **Accuracy:** For the user query "I have 10000 pesos. I want to buy 4 for normal edition and the rest is the premium edition.", the calculation MUST correctly yield:
    - 7 Total Units (4 Normal, 3 Premium)
    - 9,300 Pesos Total Cost
    - 700 Pesos Remaining Balance
  - **Reasoning:** The LLM must correctly generate an "Efficiency Tip" based on the remaining balance and the price differences. For instance, if 700 Pesos remains, and a Premium Edition mouse costs 1100 Pesos, a tip like "You have 700 Pesos remaining. You would need an additional 400 Pesos to purchase one more Premium Edition mouse (1,100 Pesos)." would be appropriate.

User's natural language request: "{{userQuery}}"
`,
});

// Define the Genkit flow.
const optimalGamingMousePlanFlow = ai.defineFlow(
  {
    name: 'optimalGamingMousePlanFlow',
    inputSchema: OptimalGamingMousePlanInputSchema,
    outputSchema: OptimalGamingMousePlanOutputSchema,
  },
  async (input) => {
    // Call the prompt with the user's query.
    const { output } = await optimalGamingMousePlanPrompt(input);
    // Ensure the output is not null and return it.
    if (!output) {
      throw new Error('Failed to generate optimal gaming mouse plan.');
    }
    return output;
  }
);
