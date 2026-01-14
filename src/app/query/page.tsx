import { Header } from "@/components/layout/header";
import { QueryInterface } from "@/components/query/query-interface";

export default function QueryPage() {
  return (
    <div className="flex flex-col h-screen">
      <Header title="Query Data" />
      <main className="flex-1 p-4 md:p-6 overflow-auto">
        <QueryInterface />
      </main>
    </div>
  );
}
