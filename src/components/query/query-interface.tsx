"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { NlToSql } from "@/components/query/nl-to-sql";
import { PdfQuery } from "@/components/query/pdf-query";

export function QueryInterface() {
  return (
    <Tabs defaultValue="nl-to-sql" className="w-full">
      <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto">
        <TabsTrigger value="nl-to-sql">Natural Language to SQL</TabsTrigger>
        <TabsTrigger value="pdf-query">Query PDF Reports</TabsTrigger>
      </TabsList>
      <TabsContent value="nl-to-sql">
        <NlToSql />
      </TabsContent>
      <TabsContent value="pdf-query">
        <PdfQuery />
      </TabsContent>
    </Tabs>
  );
}
