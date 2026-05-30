'use client';

import { useExpenses } from '@/hooks/useExpenses';
import { formatCurrency, formatDate } from '@/lib/utils';
import { EXPENSE_CATEGORIES } from '@/constants';
import { Skeleton } from '@/components/ui/skeleton';

export function ExpenseList() {
  const { data: expenses, isLoading } = useExpenses();

  if (isLoading) {
    return <Skeleton className="h-96 w-full" />;
  }

  return (
    <div className="space-y-4">
      {expenses && expenses.length > 0 ? (
        expenses.map((expense) => (
          <div
            key={expense.id}
            className="flex items-center justify-between rounded-lg border p-4"
          >
            <div>
              <p className="font-medium">{expense.category}</p>
              <p className="text-sm text-muted-foreground">
                {formatDate(expense.date)}
              </p>
              {expense.description && (
                <p className="mt-1 text-sm text-muted-foreground">
                  {expense.description}
                </p>
              )}
            </div>
            <p className="font-semibold">{formatCurrency(expense.amount)}</p>
          </div>
        ))
      ) : (
        <p className="text-center text-muted-foreground">No expenses yet</p>
      )}
    </div>
  );
}