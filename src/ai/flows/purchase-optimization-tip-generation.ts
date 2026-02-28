'use server';
/**
 * @fileOverview A Genkit flow for generating an efficiency tip for gaming mouse purchases.
 *
 * - generateEfficiencyTip - A function that handles the generation of an efficiency tip.
 * - GenerateEfficiencyTipInput - The input type for the generateEfficiencyTip function.
 * - GenerateEfficiencyTipOutput - The return type for the generateEfficiencyTip function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateEfficiencyTipInputSchema = z.object({
  remainingBalance: z.number().describe('The remaining budget in Pesos after the initial purchase plan.'),
  normalEditionPrice: z.number().describe('The price of a Normal Edition gaming mouse in Pesos.'),
  premiumEditionPrice: z.number().describe('The price of a Premium Edition gaming mouse in Pesos.'),
}).describe('Input for generating an efficiency tip for gaming mouse purchases.');

export type GenerateEfficiencyTipInput = z.infer<typeof GenerateEfficiencyTipInputSchema>;

const GenerateEfficiencyTipOutputSchema = z.object({
  tip: z.string().describe('A concise efficiency tip to optimize spending, such as upgrading units.'),
}).describe('Output containing the generated efficiency tip.');

export type GenerateEfficiencyTipOutput = z.infer<typeof GenerateEfficiencyTipOutputSchema>;

export async function generateEfficiencyTip(input: GenerateEfficiencyTipInput): Promise<GenerateEfficiencyTipOutput> {
  return generateEfficiencyTipFlow(input);
}

const efficiencyTipPrompt = ai.definePrompt({
  name: 'efficiencyTipPrompt',
  input: {schema: GenerateEfficiencyTipInputSchema},
  output: {schema: GenerateEfficiencyTipOutputSchema},
  prompt: `You are an AI assistant specialized in optimizing gaming mouse purchase plans.
Your goal is to provide a concise "Efficiency Tip" to help the user make the most of their remaining budget.

Here is the financial context:
- Remaining Budget: {{{remainingBalance}}} Pesos
- Price of a Normal Edition Mouse: {{{normalEditionPrice}}} Pesos
- Price of a Premium Edition Mouse: {{{premiumEditionPrice}}} Pesos

Considering the price difference between a Premium Edition and a Normal Edition mouse, and the remaining budget, generate an "Efficiency Tip".
If the remaining budget is sufficient to upgrade one or more Normal Edition mice to Premium Edition, suggest how many upgrades are possible.
If not, provide other sensible advice on what to do with the remaining budget.

Example: If remaining budget is 700 Pesos, Normal is 1200, Premium is 1500 (difference 300), tip could be: "You have 700 Pesos remaining. You could upgrade two Normal Edition mice to Premium Edition mice (costing 300 Pesos each to upgrade)."
Example: If remaining budget is 200 Pesos, Normal is 1200, Premium is 1500, tip could be: "You have 200 Pesos remaining. This is not enough to upgrade a mouse. Consider saving it or using it for accessories."

Your response should be a single, direct tip string for the 'tip' field.
`,
});

const generateEfficiencyTipFlow = ai.defineFlow(
  {
    name: 'generateEfficiencyTipFlow',
    inputSchema: GenerateEfficiencyTipInputSchema,
    outputSchema: GenerateEfficiencyTipOutputSchema,
  },
  async (input) => {
    const {output} = await efficiencyTipPrompt(input);
    return output!;
  }
);
