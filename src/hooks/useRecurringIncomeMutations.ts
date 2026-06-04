import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { RecurringIncome } from '@/types';
import { RecurringIncomeFormData } from '@/types/form';

export function useRecurringIncomeMutations() {
  const queryClient = useQueryClient();

  const createMutation = useMutation({
    mutationFn: api.recurringIncome.create,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['recurringIncome'] }),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<RecurringIncomeFormData> }) =>
      api.recurringIncome.update(id, data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['recurringIncome'] }),
  });

  const deleteMutation = useMutation({
    mutationFn: api.recurringIncome.delete,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['recurringIncome'] }),
  });

  return { createMutation, updateMutation, deleteMutation };
}