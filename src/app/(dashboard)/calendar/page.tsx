"use client";

import { useState } from 'react';
import CalendarView from '@/components/calendar/CalendarView';
import { Button } from '@/components/ui/button';
import { seedData } from '@/lib/seed-data';

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date());

  return (
    <div className="space-y-4 px-2 sm:px-0">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold sm:text-2xl">Calendar</h1>
        <div className="flex gap-1 sm:space-x-2">
          <Button variant="outline" size="sm" onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1))}>
            ‹
          </Button>
          <Button variant="outline" size="sm" onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1))}>
            ›
          </Button>
        </div>
      </div>
      <CalendarView
        recurringIncome={seedData.recurringIncome}
        bills={seedData.bills}
        income={seedData.income}
        currentDate={currentDate}
      />
    </div>
  );
}