'use server';
/**
 * @fileOverview A GenAI tool to assist company admins in drafting compelling project summaries and detailed descriptions.
 *
 * - generateProjectDescription - A function that handles the generation of project descriptions.
 * - GenerateProjectDescriptionInput - The input type for the generateProjectDescription function.
 * - GenerateProjectDescriptionOutput - The return type for the generateProjectDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateProjectDescriptionInputSchema = z.object({
  projectName: z.string().describe('The name of the project.'),
  projectCategory: z.string().describe('The category of the project (e.g., "Web Development", "Mobile App", "Branding").'),
  projectGoals: z.array(z.string()).describe('A list of the project\'s primary objectives.').min(1, 'At least one goal is required.'),
  projectChallenges: z.array(z.string()).describe('A list of challenges faced during the project.').min(1, 'At least one challenge is required.'),
  projectSolutions: z.array(z.string()).describe('A list of solutions implemented to overcome challenges.').min(1, 'At least one solution is required.'),
  projectOutcomes: z.array(z.string()).describe('A list of the successful results or impact of the project.').min(1, 'At least one outcome is required.'),
  targetAudience: z.string().describe('The intended audience for the project.'),
});
export type GenerateProjectDescriptionInput = z.infer<typeof GenerateProjectDescriptionInputSchema>;

const GenerateProjectDescriptionOutputSchema = z.object({
  summary: z.string().describe('A concise, compelling summary of the project.'),
  detailedDescription: z.string().describe('A comprehensive description detailing goals, challenges, solutions, and outcomes.'),
});
export type GenerateProjectDescriptionOutput = z.infer<typeof GenerateProjectDescriptionOutputSchema>;

export async function generateProjectDescription(input: GenerateProjectDescriptionInput): Promise<GenerateProjectDescriptionOutput> {
  return generateProjectDescriptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateProjectDescriptionPrompt',
  input: {schema: GenerateProjectDescriptionInputSchema},
  output: {schema: GenerateProjectDescriptionOutputSchema},
  prompt: `You are an expert marketing copywriter specializing in creating compelling project descriptions for company portfolios. Your task is to generate a concise summary and a detailed description for a project based on the provided inputs.

Project Name: {{{projectName}}}
Project Category: {{{projectCategory}}}
Target Audience: {{{targetAudience}}}

Project Goals:
{{#each projectGoals}}- {{{this}}}
{{/each}}

Project Challenges:
{{#each projectChallenges}}- {{{this}}}
{{/each}}

Project Solutions:
{{#each projectSolutions}}- {{{this}}}
{{/each}}

Project Outcomes:
{{#each projectOutcomes}}- {{{this}}}
{{/each}}

Please provide a compelling summary and a detailed description that highlights the project's success and addresses all key aspects.
`,
});

const generateProjectDescriptionFlow = ai.defineFlow(
  {
    name: 'generateProjectDescriptionFlow',
    inputSchema: GenerateProjectDescriptionInputSchema,
    outputSchema: GenerateProjectDescriptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
