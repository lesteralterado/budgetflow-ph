'use client';

import { useBills } from '@/hooks/useBills';
import { formatCurrency, formatDate } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';
import { BillStatus } from '@/types';

export default function BillsList() {
  const { data: bills, isLoading } = useBills();

  if (isLoading) {
    return <Skeleton className="h-96 w-full" />;
  }

  return (
    <div className="space-y-4">
      {bills && bills.length > 0 ? (
        bills.map((bill) => (
          <div
            key={bill.id}
            className="flex items-center justify-between rounded-lg border p-4"
          >
            <div>
              <p className="font-medium">{bill.name}</p>
              <p className="text-sm text-muted-foreground">
                {formatDate(bill.dueDate)} • {bill.frequency}
              </p>
            </div>
            <div className="text-right">
              <p className="font-semibold">{formatCurrency(bill.amount)}</p>
              <span
                className={`text-xs capitalize ${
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
          </div>
        ))
      ) : (
        <p className="text-center text-muted-foreground">No bills yet</p>
      )}
    </div>
  );
}