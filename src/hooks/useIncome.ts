import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { Income, IncomeFormData } from '@/types';
import { IncomeFormData } from '@/types/form';

export function useIncome() {
  return useQuery({
    queryKey: ['income'],
    queryFn: () => api.income.getAll(),
    select: (data) => data.data,
  });
}

export function useIncomeMutations() {
  const queryClient = useQueryClient();

  const createMutation = useMutation({
    mutationFn: api.income.create,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['income'] }),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<IncomeFormData> }) =>
      api.income.update(id, data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['income'] }),
  });

  const deleteMutation = useMutation({
    mutationFn: api.income.delete,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['income'] }),
  });

  return { createMutation, updateMutation, deleteMutation };
}