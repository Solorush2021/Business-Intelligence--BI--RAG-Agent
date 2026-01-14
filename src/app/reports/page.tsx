import { Header } from "@/components/layout/header";
import { ReportsTable } from "@/components/reports/reports-table";

export default function ReportsPage() {
  return (
    <div className="flex flex-col h-screen">
      <Header title="Automated Reports" />
      <main className="flex-1 p-4 md:p-6 overflow-auto">
        <ReportsTable />
      </main>
    </div>
  );
}
