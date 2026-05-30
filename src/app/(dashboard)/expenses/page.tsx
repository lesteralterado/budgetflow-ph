'use client';

import { ExpenseList } from '@/components/expenses/expense-list';
import { AddExpenseDialog } from '@/components/expenses/add-expense-dialog';

export default function ExpensesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Expenses</h1>
        <AddExpenseDialog />
      </div>
      <ExpenseList />
    </div>
  );
}