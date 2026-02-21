'use server';
/**
 * @fileOverview A GenAI-powered skill recommendation system for students.
 *
 * - studentSkillGapRecommendation - A function that recommends skills for a student based on their profile and company requirements.
 * - StudentSkillGapRecommendationInput - The input type for the studentSkillGapRecommendation function.
 * - StudentSkillGapRecommendationOutput - The return type for the studentSkillGapRecommendation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CompanyRequirementsSchema = z.object({
  companyName: z.string().describe('The name of the company.'),
  minCGPA: z.number().describe('Minimum CGPA required by the company.'),
  allowedBranches: z
    .array(z.string())
    .describe('List of branches allowed by the company.'),
  maxBacklogs: z.number().describe('Maximum backlogs allowed by the company.'),
  requiredSkills: z
    .array(z.string())
    .describe('List of skills required by the company.'),
});

const StudentSkillGapRecommendationInputSchema = z.object({
  studentName: z.string().describe('The name of the student.'),
  studentBranch: z.string().describe('The academic branch of the student.'),
  studentCGPA: z.number().describe('The CGPA of the student.'),
  studentBacklogs: z.number().describe('The number of backlogs the student has.'),
  studentSkills: z
    .array(z.string())
    .describe('List of skills the student possesses.'),
  internshipExperience: z
    .string()
    .optional()
    .describe('Description of the student\'s internship experience, if any.'),
  companies: z
    .array(CompanyRequirementsSchema)
    .describe('List of preferred companies and their requirements.'),
});
export type StudentSkillGapRecommendationInput = z.infer<
  typeof StudentSkillGapRecommendationInputSchema
>;

const StudentSkillGapRecommendationOutputSchema = z.object({
  recommendedSkills: z
    .array(z.string())
    .describe(
      'A list of specific skills the student should acquire to meet company requirements.'
    ),
  explanation: z
    .string()
    .describe(
      'A detailed explanation of why these skills are recommended, referencing specific company requirements and student gaps.'
    ),
});
export type StudentSkillGapRecommendationOutput = z.infer<
  typeof StudentSkillGapRecommendationOutputSchema
>;

export async function studentSkillGapRecommendation(
  input: StudentSkillGapRecommendationInput
): Promise<StudentSkillGapRecommendationOutput> {
  return studentSkillGapRecommendationFlow(input);
}

const skillRecommendationPrompt = ai.definePrompt({
  name: 'skillRecommendationPrompt',
  input: { schema: StudentSkillGapRecommendationInputSchema },
  output: { schema: StudentSkillGapRecommendationOutputSchema },
  prompt: `You are an expert career counselor specializing in skill development for job placements. Your goal is to analyze a student's profile against specific company requirements and recommend actionable skills to bridge any gaps, explaining your reasoning clearly.

Here is the student's profile:
Name: {{{studentName}}}
Branch: {{{studentBranch}}}
CGPA: {{{studentCGPA}}}
Backlogs: {{{studentBacklogs}}}
Skills: {{#each studentSkills}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}{{#if internshipExperience}}
Internship Experience: {{{internshipExperience}}}{{/if}}

Here are the preferred companies and their requirements:
{{#each companies}}
Company Name: {{{companyName}}}
Minimum CGPA: {{{minCGPA}}}
Allowed Branches: {{#each allowedBranches}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
Max Backlogs: {{{maxBacklogs}}}
Required Skills: {{#each requiredSkills}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

{{/each}}

Based on the student's profile and the requirements of the preferred companies, identify the most critical skills the student should acquire to increase their eligibility. Provide a list of recommended skills and a clear explanation for each recommendation, highlighting which company's requirements it addresses and why the student currently falls short.`,
});

const studentSkillGapRecommendationFlow = ai.defineFlow(
  {
    name: 'studentSkillGapRecommendationFlow',
    inputSchema: StudentSkillGapRecommendationInputSchema,
    outputSchema: StudentSkillGapRecommendationOutputSchema,
  },
  async (input) => {
    const { output } = await skillRecommendationPrompt(input);
    return output!;
  }
);
