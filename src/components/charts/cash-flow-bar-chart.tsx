'use client';

import { useDashboardCharts } from '@/hooks/useDashboardCharts';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { Skeleton } from '@/components/ui/skeleton';

export function CashFlowBarChart() {
  const { data, isLoading } = useDashboardCharts();

  if (isLoading || !data) {
    return <Skeleton className="h-64 w-full" />;
  }

  return (
    <div className="rounded-lg border bg-card p-4">
      <h3 className="mb-4 text-lg font-semibold">Weekly Cash Flow</h3>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data!.weeklyCashFlow}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="week" />
          <YAxis />
          <Tooltip
            formatter={(value: number) => [`₱${value.toLocaleString()}`, '']}
          />
          <Bar dataKey="income" fill="#00C49F" name="Income" />
          <Bar dataKey="expenses" fill="#FF8042" name="Expenses" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}