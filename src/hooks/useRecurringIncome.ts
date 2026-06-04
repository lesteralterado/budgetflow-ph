import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { RecurringIncome } from '@/types';

export function useRecurringIncome() {
  return useQuery({
    queryKey: ['recurringIncome'],
    queryFn: () => api.recurringIncome.getAll(),
    select: (data) => data.data,
  });
}