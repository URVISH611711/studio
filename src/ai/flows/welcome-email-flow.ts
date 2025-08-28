'use server';
/**
 * @fileOverview A flow for generating a welcome email.
 *
 * - generateWelcomeEmail - A function that handles generating the email content.
 * - WelcomeEmailInput - The input type for the generateWelcomeEmail function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const WelcomeEmailInputSchema = z.object({
  name: z.string().describe('The name of the user who just registered.'),
  email: z.string().email().describe('The email of the user.'),
});

export type WelcomeEmailInput = z.infer<typeof WelcomeEmailInputSchema>;

export async function generateWelcomeEmail(input: WelcomeEmailInput): Promise<string> {
  return welcomeEmailFlow(input);
}

const prompt = ai.definePrompt({
  name: 'welcomeEmailPrompt',
  input: { schema: WelcomeEmailInputSchema },
  output: { format: 'text' },
  prompt: `You are a helpful assistant for Account Forge.

A new user has just signed up. Your task is to generate a friendly and welcoming email body for them.

The email should:
1.  Welcome the user by their name.
2.  Confirm their registration with their email address.
3.  Briefly mention what they can do with Account Forge.
4.  End with a warm closing.

User Name: {{{name}}}
User Email: {{{email}}}

Generate only the body of the email. Do not include a subject line.`,
});

const welcomeEmailFlow = ai.defineFlow(
  {
    name: 'welcomeEmailFlow',
    inputSchema: WelcomeEmailInputSchema,
    outputSchema: z.string(),
  },
  async (input) => {
    const llmResponse = await prompt(input);
    return llmResponse.text;
  }
);
