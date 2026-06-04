'use client';

import { useUpcomingBills } from '@/hooks/useBills';
import { formatCurrency, formatDate } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';
import { BillStatus } from '@/types';

export function UpcomingBills() {
  const { data: bills, isLoading } = useUpcomingBills();

  if (isLoading || !bills) {
    return <Skeleton className="h-64 w-full" />;
  }

  return (
    <div className="rounded-lg border bg-card p-4">
      <h3 className="mb-4 text-lg font-semibold">Upcoming Bills</h3>
      {bills && bills.length > 0 ? (
        <ul className="space-y-2">
          {bills.map((bill) => (
            <li
              key={bill.id}
              className="flex items-center justify-between rounded-md border p-3"
            >
              <div>
                <p className="font-medium">{bill.name}</p>
                <p className="text-sm text-muted-foreground">
                  {formatDate(bill.dueDate)}
                </p>
              </div>
              <div className="text-right">
                <p className="font-semibold">{formatCurrency(bill.amount)}</p>
                <span
                  className={`text-xs ${
                    bill.status === 'Paid'
                      ? 'text-green-600'
                      : bill.status === 'Overdue'
                      ? 'text-red-600'
                      : 'text-yellow-600'
                  }`}
                >
                  {bill.status}
                </span>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-center text-muted-foreground">No upcoming bills</p>
      )}
    </div>
  );
}