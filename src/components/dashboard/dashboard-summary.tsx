'use client';

import { useDashboard } from '@/hooks/useDashboard';
import { formatCurrency } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';

export function DashboardSummary() {
  const { data, isLoading, error } = useDashboard();

  if (isLoading || !data) {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {[...Array(6)].map((_, i) => (
          <Skeleton key={i} className="h-24 w-full" />
        ))}
      </div>
    );
  }

  if (error) {
    return <div className="text-destructive">Failed to load dashboard</div>;
  }

   const stats = [
      {
        title: 'Monthly Income',
        value: formatCurrency(data.monthlyIncome),
        description: 'Total income this month',
      },
      {
        title: 'Monthly Expenses',
        value: formatCurrency(data.monthlyExpenses),
        description: 'Total spent this month',
      },
      {
        title: 'Total Savings',
        value: formatCurrency(data.totalSavings),
        description: 'Your total savings',
      },
      {
        title: 'Business Fund',
        value: formatCurrency(data.businessFund),
        description: 'For business investments',
      },
      {
        title: 'Learning Fund',
        value: formatCurrency(data.learningFund),
        description: 'For education and skills',
      },
      {
        title: 'Family Support',
        value: formatCurrency(data.familySupportTotal),
        description: `Support provided: ${formatCurrency(data.familySupportTotal)}/${formatCurrency(data.familySupportGoal)}`,
      },
    ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {stats.map((stat) => (
        <div
          key={stat.title}
          className="rounded-lg border bg-card p-4 text-card-foreground shadow-sm"
        >
          <p className="text-sm font-medium">{stat.title}</p>
          <p className="text-2xl font-bold">{stat.value}</p>
          <p className="text-xs text-muted-foreground">{stat.description}</p>
        </div>
      ))}
    </div>
  );
}