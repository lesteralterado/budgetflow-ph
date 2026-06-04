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

  return (
    <div
      className={`relative min-h-[80px] border rounded-lg p-2 cursor-pointer ${
        !isInMonth ? 'opacity-50' : ''
      }`}
      onClick={() => setShowPopup(true)}
    >
      <div className="flex justify-between items-start mb-1">
        <div className="text-xs font-medium">{dayOfMonth}</div>
        {netBalance !== 0 && (
          <div className={`text-xs font-medium ${
            netBalance >= 0 ? 'text-green-600' : 'text-red-600'
          }`}>
            {formatCurrency(Math.abs(netBalance))}
          </div>
        )}
      </div>

      <div className="space-y-1 text-xs">
        {dayIncome.map((inc) => (
          <div key={inc.id} className="flex justify-between">
            <span className="text-green-600">+{formatCurrency(inc.amount)}</span>
            <span className="text-xs">{inc.source}</span>
          </div>
        ))}
        {dayBills.map((bill) => (
          <div key={bill.id} className="flex justify-between">
            <span className="text-red-600">-{formatCurrency(bill.amount)}</span>
            <span className="text-xs">{bill.name}</span>
          </div>
        ))}
      </div>

      {!isInMonth && (
        <div className="absolute inset-0 flex items-center justify-center text-xs text-muted-foreground">
          {dayOfMonth}
        </div>
      )}

      {/* Popup for adding income/bill */}
      {showPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white rounded-lg p-6 w-96 relative">
            <button
              className="absolute right-2 top-2 text-gray-400 hover:text-gray-600"
              onClick={() => setShowPopup(false)}
            >
              ×
            </button>
            <h2 className="text-lg font-bold mb-4">Add Event for {dateStr}</h2>
            <div className="space-y-4">
              <Button variant="default" onClick={() => {/* TODO: Add income */}}>
                Add Income
              </Button>
              <Button variant="destructive" onClick={() => {/* TODO: Add bill */}}>
                Add Bill
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}