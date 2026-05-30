'use client';

import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { formatCurrency, formatDate } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';

export default function BusinessInvestmentList() {
  const { data: investments, isLoading } = useQuery({
    queryKey: ['business-investment'],
    queryFn: () => api.businessInvestment.getAll(),
    select: (data) => data.data,
  });

  if (isLoading) {
    return <Skeleton className="h-96 w-full" />;
  }

  return (
    <div className="space-y-4">
      {investments && investments.length > 0 ? (
        investments.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between rounded-lg border p-4"
          >
            <div>
              <p className="font-medium">{item.category}</p>
              <p className="text-sm text-muted-foreground">
                {formatDate(item.date)}
              </p>
              {item.description && (
                <p className="mt-1 text-sm text-muted-foreground">
                  {item.description}
                </p>
              )}
            </div>
            <p className="font-semibold">{formatCurrency(item.amount)}</p>
          </div>
        ))
      ) : (
        <p className="text-center text-muted-foreground">
          No business investment entries yet
        </p>
      )}
    </div>
  );
}