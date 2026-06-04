import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { RecurringBill } from '@/types';
import { RecurringBillFormData } from '@/types/form';

export function useBills() {
  return useQuery({
    queryKey: ['bills'],
    queryFn: () => api.bills.getAll(),
    select: (data) => data.data,
  });
}

export function useUpcomingBills() {
  return useQuery({
    queryKey: ['bills', 'upcoming'],
    queryFn: () => api.bills.upcoming(),
    select: (data) => data.data,
  });
}

export function useBillMutations() {
  const queryClient = useQueryClient();

  const createMutation = useMutation({
    mutationFn: api.bills.create,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['bills'] }),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<RecurringBillFormData> }) =>
      api.bills.update(id, data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['bills'] }),
  });

  const deleteMutation = useMutation({
    mutationFn: api.bills.delete,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['bills'] }),
  });

  const payMutation = useMutation({
    mutationFn: api.bills.pay,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['bills'] }),
  });

  return { createMutation, updateMutation, deleteMutation, payMutation };
}