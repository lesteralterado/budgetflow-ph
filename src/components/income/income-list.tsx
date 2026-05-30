'use client';

import { useIncome } from '@/hooks/useIncome';
import { formatCurrency, formatDate } from '@/lib/utils';
import { INCOME_CATEGORIES } from '@/constants';
import { Skeleton } from '@/components/ui/skeleton';

export function IncomeList() {
  const { data: income, isLoading } = useIncome();

  if (isLoading) {
    return <Skeleton className="h-96 w-full" />;
  }

  return (
    <div className="space-y-4">
      {income && income.length > 0 ? (
        income.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between rounded-lg border p-4"
          >
            <div>
              <p className="font-medium">{item.source}</p>
              <p className="text-sm text-muted-foreground">
                {formatDate(item.date)}
              </p>
              {item.notes && (
                <p className="mt-1 text-sm text-muted-foreground">{item.notes}</p>
              )}
            </div>
            <div className="text-right">
              <p className="font-semibold">{formatCurrency(item.amount)}</p>
              <span className="text-xs capitalize text-muted-foreground">
                {item.category}
              </span>
            </div>
          </div>
        ))
      ) : (
        <p className="text-center text-muted-foreground">No income entries yet</p>
      )}
    </div>
  );
}