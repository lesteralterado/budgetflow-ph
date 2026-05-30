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
import { FamilySupportForm } from './family-support-form';

export default function AddFamilySupportDialog() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Support
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Family Support</DialogTitle>
          <DialogDescription>
            Record a family support contribution.
          </DialogDescription>
        </DialogHeader>
        <FamilySupportForm onSuccess={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}