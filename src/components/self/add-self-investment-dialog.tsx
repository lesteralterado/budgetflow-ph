'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Plus } from 'lucide-react';
import { SelfInvestmentForm } from './self-investment-form';

export default function AddSelfInvestmentDialog() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Investment
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Self-Investment</DialogTitle>
          <DialogDescription>
            Record an investment in your personal growth.
          </DialogDescription>
        </DialogHeader>
        <SelfInvestmentForm onSuccess={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}