"use client";

import { useState } from 'react';
import { formatCurrency } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface CalendarDayProps {
  date: Date;
  isInMonth: boolean;
  dayOfMonth: number;
  incomeOccurrences: Record<string, Array<{ amount: number; source: string; id: string }>>;
  billOccurrences: Record<string, Array<{ amount: number; name: string; id: string }>>;
}

export function CalendarDay({
  date,
  isInMonth,
  dayOfMonth,
  incomeOccurrences,
  billOccurrences,
}: CalendarDayProps) {
  const [showPopup, setShowPopup] = useState(false);
  const dateStr = date.toISOString().split('T')[0];

  const dayIncome = incomeOccurrences[dateStr] || [];
  const dayBills = billOccurrences[dateStr] || [];

  const totalIncome = dayIncome.reduce((sum, inc) => sum + inc.amount, 0);
  const totalBills = dayBills.reduce((sum, bill) => sum + bill.amount, 0);
  const netBalance = totalIncome - totalBills;

  const hasEvents = dayIncome.length > 0 || dayBills.length > 0;

  return (
    <div
      className={`relative min-h-[60px] rounded-md border p-1.5 sm:min-h-[80px] sm:p-2 transition-all duration-100 ease-out cursor-pointer select-none ${
        !isInMonth ? 'opacity-50' : 'hover:bg-muted/50 active:scale-[0.98] active:bg-muted active:shadow-[inset_0_2px_4px_rgba(0,0,0,0.1)]'
      }`}
      onClick={() => setShowPopup(true)}
      onMouseDown={(e) => e.currentTarget.focus()}
    >
      <div className="flex justify-between items-start mb-1">
        <div className="text-[10px] font-medium sm:text-xs">{dayOfMonth}</div>
        {netBalance !== 0 && isInMonth && (
          <div className={`text-[8px] font-medium sm:text-xs ${
            netBalance >= 0 ? 'text-green-600' : 'text-red-600'
          }`}>
            {formatCurrency(Math.abs(netBalance))}
          </div>
        )}
      </div>

      <div className="space-y-0.5 text-[8px] sm:text-xs">
        {dayIncome.map((inc) => (
          <div key={inc.id} className="flex justify-between">
            <span className="text-green-600">+ {formatCurrency(inc.amount).replace('₱', '')}</span>
            <span className="truncate max-w-[30px] sm:max-w-[40px]">{inc.source}</span>
          </div>
        ))}
        {dayBills.map((bill) => (
          <div key={bill.id} className="flex justify-between">
            <span className="text-red-600">- {formatCurrency(bill.amount).replace('₱', '')}</span>
            <span className="truncate max-w-[30px] sm:max-w-[40px]">{bill.name}</span>
          </div>
        ))}
      </div>

      {!isInMonth && (
        <div className="absolute inset-0 flex items-center justify-center text-[10px] text-muted-foreground sm:text-xs">
          {dayOfMonth}
        </div>
      )}

      {/* Popup for adding income/bill */}
      {showPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-lg p-4 w-full max-w-sm relative">
            <button
              className="absolute right-2 top-2 text-gray-400 hover:text-gray-600 text-lg"
              onClick={() => setShowPopup(false)}
            >
              ×
            </button>
            <h2 className="text-base font-bold mb-3 pr-6 sm:text-lg">Add Event for {dateStr}</h2>
            <div className="space-y-3">
              <Button variant="default" className="w-full" onClick={() => {/* TODO: Add income */}}>
                Add Income
              </Button>
              <Button variant="destructive" className="w-full" onClick={() => {/* TODO: Add bill */}}>
                Add Bill
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}