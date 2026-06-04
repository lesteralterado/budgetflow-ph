"use client";

import { useRecurringIncome } from '@/hooks/useRecurringIncome';
import { useBills } from '@/hooks/useBills';
import { useIncome } from '@/hooks/useIncome';
import { formatDate, formatCurrency } from '@/lib/utils';
import CalendarView from '@/components/calendar/CalendarView';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

export default function CalendarPage() {
  const { data: recurringIncome, isLoading: loadingRecurringIncome } = useRecurringIncome();
  const { data: bills, isLoading: loadingBills } = useBills();
  const { data: income, isLoading: loadingIncome } = useIncome();

  const isLoading = loadingRecurringIncome || loadingBills || loadingIncome;
  const [currentDate, setCurrentDate] = useState(new Date());

  if (isLoading) {
    return <div className="flex h-[600px] items-center justify-center">Loading...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Calendar</h1>
        <div className="space-x-2">
          <Button variant="outline" size="sm" onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1))}>
            ‹
          </Button>
          <Button variant="outline" size="sm" onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1))}>
            ›
          </Button>
        </div>
      </div>
      <CalendarView
        recurringIncome={recurringIncome || []}
        bills={bills || []}
        income={income || []}
        currentDate={currentDate}
      />
    </div>
  );
}