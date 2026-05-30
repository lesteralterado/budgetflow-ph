'use client';

import { useDashboard } from '@/hooks/useDashboard';
import { formatCurrency } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';

export function DashboardSummary() {
  const { data, isLoading, error } = useDashboard();

  if (isLoading) {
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
      description: 'Across all goals',
    },
    {
      title: 'Business Fund',
      value: formatCurrency(data.businessFund),
      description: 'Business investments',
    },
    {
      title: 'Learning Fund',
      value: formatCurrency(data.learningFund),
      description: 'Personal growth',
    },
    {
      title: 'Family Fund',
      value: `${formatCurrency(data.familySupportTotal)} of ${formatCurrency(
        data.familySupportGoal
      )}`,
      description: `${Math.round(
        (data.familySupportTotal / data.familySupportGoal) * 100
      )}%`,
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