'use server';

/**
 * @fileOverview A flow that allows users to upload PDF reports and ask questions about the content of the reports using natural language.
 *
 * - pdfReportQuerying - A function that handles the PDF report querying process.
 * - PdfReportQueryingInput - The input type for the pdfReportQuerying function.
 * - PdfReportQueryingOutput - The return type for the pdfReportQuerying function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PdfReportQueryingInputSchema = z.object({
  pdfDataUri: z
    .string()
    .describe(
      "A PDF report as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  query: z.string().describe('The natural language question about the PDF report.'),
});
export type PdfReportQueryingInput = z.infer<typeof PdfReportQueryingInputSchema>;

const PdfReportQueryingOutputSchema = z.object({
  answer: z.string().describe('The answer to the question about the PDF report.'),
});
export type PdfReportQueryingOutput = z.infer<typeof PdfReportQueryingOutputSchema>;

export async function pdfReportQuerying(input: PdfReportQueryingInput): Promise<PdfReportQueryingOutput> {
  return pdfReportQueryingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'pdfReportQueryingPrompt',
  input: {schema: PdfReportQueryingInputSchema},
  output: {schema: PdfReportQueryingOutputSchema},
  prompt: `You are a helpful assistant that answers questions about PDF reports.

  You will be given a PDF report and a question about the report.
  You will answer the question to the best of your ability using the information in the report.

  PDF Report: {{media url=pdfDataUri}}
  Question: {{{query}}}
  Answer: `,
});

const pdfReportQueryingFlow = ai.defineFlow(
  {
    name: 'pdfReportQueryingFlow',
    inputSchema: PdfReportQueryingInputSchema,
    outputSchema: PdfReportQueryingOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
