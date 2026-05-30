'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { familySupportSchema } from '@/lib/validation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { FamilySupportFormData } from '@/types/form';

export function FamilySupportForm({ onSuccess }: { onSuccess: () => void }) {
  const queryClient = useQueryClient();
  
  const { mutate, isPending } = useMutation({
    mutationFn: api.familySupport.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['family-support'] });
      onSuccess();
    },
  });

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<FamilySupportFormData>({
    resolver: zodResolver(familySupportSchema),
  });

  const onSubmit = (data: FamilySupportFormData) => {
    mutate(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="type">Type</Label>
        <Select
          onValueChange={(value) =>
            setValue('type', value as FamilySupportFormData['type'])
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="Select type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Parents">Parents</SelectItem>
            <SelectItem value="Family Contributions">
              Family Contributions
            </SelectItem>
            <SelectItem value="Allowances">Allowances</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="amount">Amount</Label>
        <Input
          id="amount"
          type="number"
          step="0.01"
          {...register('amount', { valueAsNumber: true })}
        />
        {errors.amount && (
          <p className="text-sm text-destructive">{errors.amount.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="monthlyGoal">Monthly Goal</Label>
        <Input
          id="monthlyGoal"
          type="number"
          step="0.01"
          {...register('monthlyGoal', { valueAsNumber: true })}
        />
        {errors.monthlyGoal && (
          <p className="text-sm text-destructive">
            {errors.monthlyGoal.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="notes">Notes (optional)</Label>
        <Textarea id="notes" {...register('notes')} />
      </div>

      <Button type="submit" className="w-full" disabled={isPending}>
        {isPending ? 'Adding...' : 'Add Family Support'}
      </Button>
    </form>
  );
}