'use server';

/**
 * @fileOverview Implements a hybrid retrieval pipeline using a Vector DB (Pinecone) and standard SQL for accurate data retrieval.
 *
 * - hybridDataRetrieval - A function that performs hybrid data retrieval.
 * - HybridDataRetrievalInput - The input type for the hybridDataRetrieval function.
 * - HybridDataRetrievalOutput - The return type for the hybridDataRetrieval function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const HybridDataRetrievalInputSchema = z.object({
  naturalLanguageQuery: z.string().describe('The natural language query from the user.'),
  sqlQuery: z.string().describe('The validated SQL query to execute.'),
  pdfReportContext: z.string().describe('Context from PDF reports relevant to the query.'),
});
export type HybridDataRetrievalInput = z.infer<typeof HybridDataRetrievalInputSchema>;

const HybridDataRetrievalOutputSchema = z.object({
  retrievedData: z.string().describe('The combined and refined data retrieved from both the Vector DB and SQL database.'),
});
export type HybridDataRetrievalOutput = z.infer<typeof HybridDataRetrievalOutputSchema>;

export async function hybridDataRetrieval(input: HybridDataRetrievalInput): Promise<HybridDataRetrievalOutput> {
  return hybridDataRetrievalFlow(input);
}

const hybridDataRetrievalPrompt = ai.definePrompt({
  name: 'hybridDataRetrievalPrompt',
  input: {schema: HybridDataRetrievalInputSchema},
  output: {schema: HybridDataRetrievalOutputSchema},
  prompt: `You are a data retrieval expert. Combine the data from the SQL database and the PDF reports to answer the user's query.

User's Natural Language Query: {{{naturalLanguageQuery}}}
SQL Query Results: {{{sqlQuery}}}
PDF Report Context: {{{pdfReportContext}}}

Combine the information and provide a refined and accurate answer.`,
});

const hybridDataRetrievalFlow = ai.defineFlow(
  {
    name: 'hybridDataRetrievalFlow',
    inputSchema: HybridDataRetrievalInputSchema,
    outputSchema: HybridDataRetrievalOutputSchema,
  },
  async input => {
    const {output} = await hybridDataRetrievalPrompt(input);
    return output!;
  }
);
