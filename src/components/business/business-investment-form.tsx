'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { businessInvestmentSchema } from '@/lib/validation';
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
import { BusinessInvestmentFormData } from '@/types/form';

export function BusinessInvestmentForm({ onSuccess }: { onSuccess: () => void }) {
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: api.businessInvestment.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['business-investment'] });
      onSuccess();
    },
  });

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<BusinessInvestmentFormData>({
    resolver: zodResolver(businessInvestmentSchema),
  });

  const onSubmit = (data: BusinessInvestmentFormData) => {
    mutate(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="category">Category</Label>
        <Select
          onValueChange={(value) =>
            setValue('category', value as BusinessInvestmentFormData['category'])
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="Select category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Hosting">Hosting</SelectItem>
            <SelectItem value="Domains">Domains</SelectItem>
            <SelectItem value="Marketing">Marketing</SelectItem>
            <SelectItem value="Ads">Ads</SelectItem>
            <SelectItem value="Design Assets">Design Assets</SelectItem>
            <SelectItem value="Software">Software</SelectItem>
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