import FamilySupportList from '@/components/family/family-support-list';
import AddFamilySupportDialog from '@/components/family/add-family-support-dialog';

export default function FamilyPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Family Support</h1>
        <AddFamilySupportDialog />
      </div>
      <FamilySupportList />
    </div>
  );
}