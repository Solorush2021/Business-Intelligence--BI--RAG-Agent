'use server';

import { naturalLanguageToSQL } from '@/ai/flows/natural-language-to-sql';
import { pdfReportQuerying } from '@/ai/flows/pdf-report-querying';

export async function generateSqlFromNaturalLanguage(naturalLanguageQuery: string) {
  try {
    // In a real app, you would get this from your DB schema management
    const databaseSchemaDescription = `
      Table: sales
      Columns: id (INT), product_name (VARCHAR), sale_date (DATE), amount (DECIMAL), region (VARCHAR)
      
      Table: customers
      Columns: id (INT), name (VARCHAR), signup_date (DATE), country (VARCHAR)
    `;

    const result = await naturalLanguageToSQL({
      naturalLanguageQuery,
      databaseSchemaDescription,
    });
    
    // Here you would execute the SQL query against your database.
    // For this demo, we'll return a mocked result.
    const mockData = [
      { product: 'Widget A', total_sales: 5000 },
      { product: 'Widget B', total_sales: 7500 },
      { product: 'Gadget C', total_sales: 3200 },
    ];
    
    return {
      sqlQuery: result.sqlQuery,
      data: mockData,
      error: null,
    };
  } catch (e) {
    console.error(e);
    const error = e instanceof Error ? e.message : 'An unknown error occurred.';
    return { sqlQuery: null, data: null, error };
  }
}

export async function queryPdfReport(pdfDataUri: string, query: string) {
    try {
        const result = await pdfReportQuerying({
            pdfDataUri,
            query,
        });

        return {
            answer: result.answer,
            error: null,
        }
    } catch(e) {
        console.error(e);
        const error = e instanceof Error ? e.message : 'An unknown error occurred.';
        return { answer: null, error };
    }
}
