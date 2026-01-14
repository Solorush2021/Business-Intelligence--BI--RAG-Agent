'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { queryPdfReport } from '@/app/actions';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal, Bot, Loader2, FileCheck2, Lightbulb } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const formSchema = z.object({
  pdf: z.any().refine((files) => files?.length > 0, "A PDF file is required."),
  query: z.string().min(10, 'Please enter a more detailed query.'),
});

export function PdfQuery() {
  const [isLoading, setIsLoading] = useState(false);
  const [answer, setAnswer] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<string>('');

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { query: '' },
  });

  const fileRef = form.register("pdf");

  function fileToDataUri(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
  }

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setAnswer(null);
    setError(null);

    const file = values.pdf[0];
    if (!file) {
      setError("No file selected.");
      setIsLoading(false);
      return;
    }
    
    try {
      setStatus('Parsing PDF...');
      const pdfDataUri = await fileToDataUri(file);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setStatus('Analyzing content...');
      const { answer, error } = await queryPdfReport(pdfDataUri, values.query);
      await new Promise(resolve => setTimeout(resolve, 1000));

      setStatus('Generating answer...');
       await new Promise(resolve => setTimeout(resolve, 800));

      if (error) {
        setError(error);
      } else {
        setAnswer(answer);
      }
      setStatus('');
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to process PDF.");
      setStatus('');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card className="max-w-4xl mx-auto mt-4">
      <CardHeader>
        <CardTitle>Query PDF Reports</CardTitle>
        <CardDescription>
          Upload a PDF report and ask questions about its content.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="pdf"
              render={() => (
                <FormItem>
                  <FormLabel>PDF Report</FormLabel>
                  <FormControl>
                    <Input type="file" accept=".pdf" {...fileRef} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="query"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your Question</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., 'What were the key findings in the market analysis section?'"
                      {...field}
                      rows={4}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  <span>{status || 'Analyzing...'}</span>
                </>
               ) : 'Ask Question'}
            </Button>
          </form>
        </Form>

        {isLoading && !answer && (
          <div className="space-y-4 pt-4">
            <AnimatePresence>
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex items-center text-sm text-muted-foreground"
                >
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    {status}
                </motion.div>
            </AnimatePresence>
            <Skeleton className="h-40 w-full" />
          </div>
        )}
        
        {error && (
            <Alert variant="destructive" className="mt-4">
                <Terminal className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        )}

        {answer && (
            <AnimatePresence>
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-4 pt-4"
                >
                     <h3 className="font-semibold">Answer</h3>
                     <div className="flex items-start gap-4 rounded-lg border bg-card p-4">
                        <div className="bg-primary text-primary-foreground rounded-full p-2 flex-shrink-0">
                            <Bot className="h-5 w-5" />
                        </div>
                        <div className="text-foreground flex-1 pt-1 text-sm space-y-4">
                            {answer.split('\n').filter(p => p.trim()).map((paragraph, index) => (
                                <p key={index}>{paragraph}</p>
                            ))}
                        </div>
                     </div>
                </motion.div>
            </AnimatePresence>
        )}
      </CardContent>
    </Card>
  );
}
