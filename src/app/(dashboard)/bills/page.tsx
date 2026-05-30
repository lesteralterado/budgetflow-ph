import BillsList from '@/components/bills/bills-list';
import AddBillDialog from '@/components/bills/add-bill-dialog';

export default function BillsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Recurring Bills</h1>
        <AddBillDialog />
      </div>
      <BillsList />
    </div>
  );
}