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
import { BusinessInvestmentForm } from './business-investment-form';

export default function AddBusinessInvestmentDialog() {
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
          <DialogTitle>Add Business Investment</DialogTitle>
          <DialogDescription>
            Record a business-related investment or expense.
          </DialogDescription>
        </DialogHeader>
        <BusinessInvestmentForm onSuccess={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}