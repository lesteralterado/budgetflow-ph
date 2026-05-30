'use client';

import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { formatCurrency, formatDate } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';

export default function FamilySupportList() {
  const { data: support, isLoading } = useQuery({
    queryKey: ['family-support'],
    queryFn: () => api.familySupport.getAll(),
    select: (data) => data.data,
  });

  if (isLoading) {
    return <Skeleton className="h-96 w-full" />;
  }

  return (
    <div className="space-y-4">
      {support && support.length > 0 ? (
        support.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between rounded-lg border p-4"
          >
            <div>
              <p className="font-medium">{item.type}</p>
              <p className="text-sm text-muted-foreground">
                {formatDate(item.date)}
              </p>
              {item.notes && (
                <p className="mt-1 text-sm text-muted-foreground">{item.notes}</p>
              )}
            </div>
            <div className="text-right">
              <p className="font-semibold">{formatCurrency(item.amount)}</p>
              <p className="text-xs text-muted-foreground">
                Goal: {formatCurrency(item.monthlyGoal)}
              </p>
            </div>
          </div>
        ))
      ) : (
        <p className="text-center text-muted-foreground">
          No family support entries yet
        </p>
      )}
    </div>
  );
}