import { IncomeList } from '@/components/income/income-list';
import { AddIncomeDialog } from '@/components/income/add-income-dialog';

export default function IncomePage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Income</h1>
        <AddIncomeDialog />
      </div>
      <IncomeList />
    </div>
  );
}