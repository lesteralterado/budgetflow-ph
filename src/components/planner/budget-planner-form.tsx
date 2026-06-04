'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { formatCurrency } from '@/lib/utils';
import { BUDGET_ALLOCATION_PERCENTAGES } from '@/constants/index';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { BudgetAllocationFormData } from '@/types/form';

export function BudgetPlannerForm() {
  const queryClient = useQueryClient();
  const [weeklyIncome, setWeeklyIncome] = useState(5000);
  const [locked, setLocked] = useState(false);

  const { mutate, isPending } = useMutation({
    mutationFn: api.budgetAllocation.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['budget-allocation'] });
    },
  });

  const calculateAllocation = (income: number) => ({
    parents: Math.round(income * (BUDGET_ALLOCATION_PERCENTAGES.parents / 100)),
    billsFund: Math.round(income * (BUDGET_ALLOCATION_PERCENTAGES.billsFund / 100)),
    food: Math.round(income * (BUDGET_ALLOCATION_PERCENTAGES.food / 100)),
    savings: Math.round(income * (BUDGET_ALLOCATION_PERCENTAGES.savings / 100)),
    business: Math.round(income * (BUDGET_ALLOCATION_PERCENTAGES.business / 100)),
    learning: Math.round(income * (BUDGET_ALLOCATION_PERCENTAGES.learning / 100)),
  });

  const allocation = calculateAllocation(weeklyIncome);
  const totalAllocated = Object.values(allocation).reduce(
    (sum, val) => sum + val,
    0
  );

  const onSubmit = () => {
    const data: BudgetAllocationFormData = {
      weeklyIncome,
      ...allocation,
    };
    mutate(data);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="weeklyIncome">Weekly Income (₱)</Label>
        <Input
          id="weeklyIncome"
          type="number"
          value={weeklyIncome}
          onChange={(e) => setWeeklyIncome(Number(e.target.value))}
          disabled={locked}
        />
      </div>

      <div>
        <h3 className="mb-4 font-semibold">Auto-allocation</h3>
        <div className="grid gap-4 md:grid-cols-2">
          {Object.entries(allocation).map(([key, value]) => (
            <div key={key} className="space-y-1">
              <Label className="capitalize">{key.replace(/([A-Z])/g, ' $1')}</Label>
              <p className="text-lg font-semibold">{formatCurrency(value)}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          Total Allocated: {formatCurrency(totalAllocated)} (
          {Math.round((totalAllocated / weeklyIncome) * 100)}% of income)
        </p>
      </div>

      <div className="flex gap-4">
        <Button variant="outline" onClick={() => setLocked(!locked)}>
          {locked ? 'Unlock' : 'Lock'} Adjustments
        </Button>
        <Button onClick={onSubmit} disabled={isPending}>
          {isPending ? 'Saving...' : 'Apply to Week'}
        </Button>
      </div>
    </div>
  );
}