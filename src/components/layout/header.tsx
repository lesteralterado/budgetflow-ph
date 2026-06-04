'use client';

import { Button } from '@/components/ui/button';
import { Bell, Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import dynamic from 'next/dynamic';

const DEMO_MODE = process.env.NEXT_PUBLIC_DEMO_MODE === 'true';
const UserButton = dynamic(() => import('@clerk/nextjs').then(mod => mod.UserButton), { ssr: false });

export function Header() {
  const { theme, setTheme } = useTheme();

  return (
    <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-4 md:px-6">
      <div className="flex-1">
        <h1 className="text-lg font-semibold">BudgetFlow PH</h1>
      </div>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      >
        <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
        <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
        <span className="sr-only">Toggle theme</span>
      </Button>
      <Button variant="ghost" size="icon">
        <Bell className="h-4 w-4" />
        <span className="sr-only">Notifications</span>
      </Button>
      {!DEMO_MODE && <UserButton />}
    </header>
  );
}