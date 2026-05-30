'use client';

import { BudgetPlannerForm } from '@/components/planner/budget-planner-form';

export default function PlannerPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Weekly Budget Planner</h1>
      <BudgetPlannerForm />
    </div>
  );
}