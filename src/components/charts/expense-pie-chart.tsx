'use client';

import { useDashboardCharts } from '@/hooks/useDashboardCharts';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from 'recharts';
import { Skeleton } from '@/components/ui/skeleton';
import { EXPENSE_CATEGORIES } from '@/constants';

const COLORS = [
  '#0088FE',
  '#00C49F',
  '#FFBB28',
  '#FF8042',
  '#8884D8',
  '#82CA9D',
  '#A4BCFC',
  '#FFC0CB',
  '#B0E0E6',
];

export function ExpensePieChart() {
  const { data, isLoading, error } = useDashboardCharts();

  if (isLoading || !data) {
    return <Skeleton className="h-64 w-full" />;
  }

  if (error) {
    return (
      <div className="rounded-lg border bg-card p-4">
        <h3 className="mb-4 text-lg font-semibold">Expenses by Category</h3>
        <p className="text-center text-destructive">Failed to load chart data</p>
      </div>
    );
  }

   const chartData = Object.entries(data.expenseByCategory)
      .filter(([_, value]) => Number(value) > 0)
      .map(([name, value]) => ({ name, value: Number(value) }));

  if (chartData.length === 0) {
    return (
      <div className="rounded-lg border bg-card p-4">
        <h3 className="mb-4 text-lg font-semibold">Expenses by Category</h3>
        <p className="text-center text-muted-foreground">No expense data available</p>
      </div>
    );
  }

  return (
    <div className="rounded-lg border bg-card p-4">
      <h3 className="mb-4 text-lg font-semibold">Expenses by Category</h3>
      <ResponsiveContainer width="100%" height={250}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, percent }) =>
              `${name} ${(percent * 100).toFixed(0)}%`
            }
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
          >
            {chartData.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>
          <Tooltip
            formatter={(value: number) => [`₱${value.toLocaleString()}`, 'Amount']}
          />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}