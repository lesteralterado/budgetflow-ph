"use client";

import { useMemo } from 'react';
import { CalendarDay } from './CalendarDay';
import { formatDate } from '@/lib/utils';

interface CalendarViewProps {
  recurringIncome: Array<{
    id: string;
    name: string;
    amount: number;
    frequency: string;
    startDate: Date;
    endDate?: Date | null;
    autoGenerate: boolean;
    status: string;
  }>;
  bills: Array<{
    id: string;
    name: string;
    amount: number;
    dueDate: Date;
    frequency: string;
    autoGenerate: boolean;
    status: string;
  }>;
  income: Array<{
    id: string;
    amount: number;
    source: string;
    date: Date;
    category: string;
    notes?: string | null;
  }>;
  currentDate: Date;
}

export default function CalendarView({
  recurringIncome,
  bills,
  income,
  currentDate,
}: CalendarViewProps) {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth(); // 0-11

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = new Date(year, month, 1);
  const startingDay = firstDayOfMonth.getDay(); // 0 (Sunday) to 6 (Saturday)

  // We want Monday as the first day of the week (1-7, with Monday=1, Sunday=0)
  // Adjust so that Monday is the first column.
  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  // We'll shift the array so that Monday is first.
  const shiftedDaysOfWeek = [...daysOfWeek.slice(1), daysOfWeek[0]];

  // Generate occurrences for recurring income and bills for the current month
  const incomeOccurrences = useMemo(() => {
    const occurrences: Record<string, Array<{ amount: number; source: string; id: string }>> = {};
    // One-time income
    income.forEach((inc) => {
      const dateStr = inc.date.toISOString().split('T')[0];
      if (!occurrences[dateStr]) {
        occurrences[dateStr] = [];
      }
      occurrences[dateStr].push({
        amount: inc.amount,
        source: inc.source,
        id: inc.id,
      });
    });

    // Recurring income
    recurringIncome.forEach((inc) => {
      let current = new Date(inc.startDate);
      const endDate = inc.endDate ? new Date(inc.endDate) : null;
      while (
        current <= new Date(year, month + 1, 0) &&
        (endDate === null || current <= endDate)
      ) {
        if (current.getMonth() === month && current.getFullYear() === year) {
          const dateStr = current.toISOString().split('T')[0];
          if (!occurrences[dateStr]) {
            occurrences[dateStr] = [];
          }
          occurrences[dateStr].push({
            amount: inc.amount,
            source: inc.name,
            id: inc.id,
          });
        }

        // Increment based on frequency
        if (inc.frequency === 'weekly') {
          current.setDate(current.getDate() + 7);
        } else if (inc.frequency === 'monthly') {
          current.setMonth(current.getMonth() + 1);
        } else if (inc.frequency === 'yearly') {
          current.setFullYear(current.getFullYear() + 1);
        } else {
          break;
        }
      }
    });

    return occurrences;
  }, [income, recurringIncome, year, month]);

  const billOccurrences = useMemo(() => {
    const occurrences: Record<string, Array<{ amount: number; name: string; id: string }>> = {};
    bills.forEach((bill) => {
      let current = new Date(bill.dueDate);
      // We don't have an endDate for bills in the current schema, but we can assume they go on forever?
      // For now, we'll just generate for the current month and the next few months? 
      // But we only need the current month for the calendar.
      // We'll generate occurrences for the current month only.
      if (current.getMonth() === month && current.getFullYear() === year) {
        const dateStr = current.toISOString().split('T')[0];
        if (!occurrences[dateStr]) {
          occurrences[dateStr] = [];
        }
        occurrences[dateStr].push({
          amount: bill.amount,
          name: bill.name,
          id: bill.id,
        });
      }

      // Also, if the bill is recurring, we need to generate future occurrences.
      // But the RecurringBill model has a frequency and a dueDate (which is the first due date?).
      // We'll assume the dueDate is the first occurrence and then it recurs.
      // We'll generate from the dueDate forward.
      let currentRecur = new Date(bill.dueDate);
      while (
        currentRecur <= new Date(year, month + 1, 0) // only current month for now
      ) {
        if (currentRecur.getMonth() === month && currentRecur.getFullYear() === year) {
          const dateStr = currentRecur.toISOString().split('T')[0];
          if (!occurrences[dateStr]) {
            occurrences[dateStr] = [];
          }
          occurrences[dateStr].push({
            amount: bill.amount,
            name: bill.name,
            id: bill.id,
          });
        }

        if (bill.frequency === 'weekly') {
          currentRecur.setDate(currentRecur.getDate() + 7);
        } else if (bill.frequency === 'monthly') {
          currentRecur.setMonth(currentRecur.getMonth() + 1);
        } else if (bill.frequency === 'yearly') {
          currentRecur.setFullYear(currentRecur.getFullYear() + 1);
        } else {
          break;
        }
      }
    });

    return occurrences;
  }, [bills, year, month]);

  return (
    <div className="space-y-4">
      <div className="flex justify-between text-base font-semibold sm:text-lg">
        <div>
          {['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][month]} {year}
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1 sm:gap-2">
        {/* Days of the week header */}
        {shiftedDaysOfWeek.map((day) => (
          <div key={day} className="text-[10px] font-medium text-center text-muted-foreground sm:text-xs">
            {day}
          </div>
        ))}

        {/* Days of the month */}
        {Array.from({ length: 42 }, (_, index) => {
          const dayOfMonth = index - startingDay + 1;
          const isInMonth = dayOfMonth >= 1 && dayOfMonth <= daysInMonth;
          const date = new Date(year, month, dayOfMonth);

          return (
            <CalendarDay
              key={index}
              date={date}
              isInMonth={isInMonth}
              dayOfMonth={dayOfMonth}
              incomeOccurrences={incomeOccurrences}
              billOccurrences={billOccurrences}
            />
          );
        })}
      </div>
    </div>
  );
}