'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { savingsGoalSchema } from '@/lib/validation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useSavingsGoalMutations } from '@/hooks/useSavingsGoals';
import { SavingsGoalFormData } from '@/types/form';

export function SavingsGoalForm({ onSuccess }: { onSuccess: () => void }) {
  const { createMutation } = useSavingsGoalMutations();
  
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SavingsGoalFormData>({
    resolver: zodResolver(savingsGoalSchema),
  });

  const onSubmit = (data: SavingsGoalFormData) => {
    createMutation.mutate(data, {
      onSuccess: () => onSuccess(),
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">Goal Name</Label>
        <Input id="name" {...register('name')} />
        {errors.name && (
          <p className="text-sm text-destructive">{errors.name.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="targetAmount">Target Amount</Label>
        <Input
          id="targetAmount"
          type="number"
          step="0.01"
          {...register('targetAmount', { valueAsNumber: true })}
        />
        {errors.targetAmount && (
          <p className="text-sm text-destructive">
            {errors.targetAmount.message}
          </p>
        )}
      </div>

      <Button type="submit" className="w-full" disabled={createMutation.isPending}>
        {createMutation.isPending ? 'Creating...' : 'Create Goal'}
      </Button>
    </form>
  );
}