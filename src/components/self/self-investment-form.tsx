'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { selfInvestmentSchema } from '@/lib/validation';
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
import { SelfInvestmentFormData } from '@/types/form';

export function SelfInvestmentForm({ onSuccess }: { onSuccess: () => void }) {
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: api.selfInvestment.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['self-investment'] });
      onSuccess();
    },
  });

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<SelfInvestmentFormData>({
    resolver: zodResolver(selfInvestmentSchema),
  });

  const onSubmit = (data: SelfInvestmentFormData) => {
    mutate(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="category">Category</Label>
        <Select
          onValueChange={(value) =>
            setValue('category', value as SelfInvestmentFormData['category'])
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="Select category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Courses">Courses</SelectItem>
            <SelectItem value="Books">Books</SelectItem>
            <SelectItem value="Certificates">Certificates</SelectItem>
            <SelectItem value="AI Tools">AI Tools</SelectItem>
            <SelectItem value="Software Subscriptions">
              Software Subscriptions
            </SelectItem>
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
        <Label htmlFor="description">Description (optional)</Label>
        <Textarea id="description" {...register('description')} />
      </div>

      <Button type="submit" className="w-full" disabled={isPending}>
        {isPending ? 'Adding...' : 'Add Investment'}
      </Button>
    </form>
  );
}