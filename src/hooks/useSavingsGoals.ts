import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { SavingsGoal } from '@/types';
import { SavingsGoalFormData } from '@/types/form';

export function useSavingsGoals() {
  return useQuery({
    queryKey: ['savings-goals'],
    queryFn: () => api.savings.getAll(),
    select: (data) => data.data,
  });
}

export function useSavingsGoalMutations() {
  const queryClient = useQueryClient();

  const createMutation = useMutation({
    mutationFn: api.savings.create,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['savings-goals'] }),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<SavingsGoalFormData> }) =>
      api.savings.update(id, data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['savings-goals'] }),
  });

  const deleteMutation = useMutation({
    mutationFn: api.savings.delete,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['savings-goals'] }),
  });

  const contributeMutation = useMutation({
    mutationFn: ({ id, amount }: { id: string; amount: number }) =>
      api.savings.contribute(id, amount),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['savings-goals'] }),
  });

  return { createMutation, updateMutation, deleteMutation, contributeMutation };
}