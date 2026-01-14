'use server';

/**
 * @fileOverview A natural language to SQL query translator AI agent.
 *
 * - naturalLanguageToSQL - A function that translates natural language questions into SQL queries.
 * - NaturalLanguageToSQLInput - The input type for the naturalLanguageToSQL function.
 * - NaturalLanguageToSQLOutput - The return type for the naturalLanguageToSQL function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const NaturalLanguageToSQLInputSchema = z.object({
  naturalLanguageQuery: z
    .string()
    .describe('The natural language question to translate into SQL.'),
  databaseSchemaDescription: z
    .string()
    .describe('A description of the database schema.'),
});
export type NaturalLanguageToSQLInput = z.infer<typeof NaturalLanguageToSQLInputSchema>;

const NaturalLanguageToSQLOutputSchema = z.object({
  sqlQuery: z.string().describe('The SQL query that answers the natural language question.'),
});
export type NaturalLanguageToSQLOutput = z.infer<typeof NaturalLanguageToSQLOutputSchema>;

export async function naturalLanguageToSQL(
  input: NaturalLanguageToSQLInput
): Promise<NaturalLanguageToSQLOutput> {
  return naturalLanguageToSQLFlow(input);
}

const prompt = ai.definePrompt({
  name: 'naturalLanguageToSQLPrompt',
  input: {schema: NaturalLanguageToSQLInputSchema},
  output: {schema: NaturalLanguageToSQLOutputSchema},
  prompt: `You are an expert SQL translator. You will translate a natural language question into a valid SQL query.

  Database Schema Description: {{{databaseSchemaDescription}}}

  Natural Language Question: {{{naturalLanguageQuery}}}

  SQL Query:`,
});

const naturalLanguageToSQLFlow = ai.defineFlow(
  {
    name: 'naturalLanguageToSQLFlow',
    inputSchema: NaturalLanguageToSQLInputSchema,
    outputSchema: NaturalLanguageToSQLOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
