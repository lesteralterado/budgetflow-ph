'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Wallet,
  Receipt,
  Calendar,
  Users,
  PiggyBank,
  BookOpen,
  Briefcase,
  Target,
  BarChart3,
  Settings,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/income', icon: Wallet, label: 'Income' },
  { href: '/expenses', icon: Receipt, label: 'Expenses' },
  { href: '/calendar', icon: Calendar, label: 'Calendar' },
  { href: '/family', icon: Users, label: 'Family Support' },
  { href: '/savings', icon: PiggyBank, label: 'Savings' },
  { href: '/self', icon: BookOpen, label: 'Self-Investment' },
  { href: '/business', icon: Briefcase, label: 'Business Investment' },
  { href: '/planner', icon: Target, label: 'Budget Planner' },
  { href: '/forecast', icon: BarChart3, label: 'Forecast' },
  { href: '/settings', icon: Settings, label: 'Settings' },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-64 flex-col border-r bg-muted/40 md:flex">
      <nav className="flex flex-col gap-2 p-4">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium hover:bg-muted',
                isActive ? 'bg-muted' : 'transparent'
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}