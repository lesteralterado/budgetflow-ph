import { DashboardSummary } from '@/components/dashboard/dashboard-summary';
import { ExpensePieChart } from '@/components/charts/expense-pie-chart';
import { CashFlowBarChart } from '@/components/charts/cash-flow-bar-chart';
import { SavingsLineChart } from '@/components/charts/savings-line-chart';
import { UpcomingBills } from '@/components/dashboard/upcoming-bills';
import { PH_CURRENCY } from '@/constants';

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>

      <DashboardSummary />

      <div className="grid gap-4 md:grid-cols-2">
        <ExpensePieChart />
        <CashFlowBarChart />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <SavingsLineChart />
        <UpcomingBills />
      </div>
    </div>
  );
}