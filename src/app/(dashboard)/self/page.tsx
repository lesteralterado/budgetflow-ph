import SelfInvestmentList from '@/components/self/self-investment-list';
import AddSelfInvestmentDialog from '@/components/self/add-self-investment-dialog';

export default function SelfPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Self-Investment</h1>
        <AddSelfInvestmentDialog />
      </div>
      <SelfInvestmentList />
    </div>
  );
}