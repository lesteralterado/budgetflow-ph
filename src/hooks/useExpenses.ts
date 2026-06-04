import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { Expense } from '@/types';
import { ExpenseFormData } from '@/types/form';

export function useExpenses() {
  return useQuery({
    queryKey: ['expenses'],
    queryFn: () => api.expenses.getAll(),
    select: (data) => data.data,
  });
}

export function useExpenseMutations() {
  const queryClient = useQueryClient();

  const createMutation = useMutation({
    mutationFn: api.expenses.create,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['expenses'] }),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<ExpenseFormData> }) =>
      api.expenses.update(id, data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['expenses'] }),
  });

  const deleteMutation = useMutation({
    mutationFn: api.expenses.delete,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['expenses'] }),
  });

  return { createMutation, updateMutation, deleteMutation };
}