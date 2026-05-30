import BusinessInvestmentList from '@/components/business/business-investment-list';
import AddBusinessInvestmentDialog from '@/components/business/add-business-investment-dialog';

export default function BusinessPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Business Investment</h1>
        <AddBusinessInvestmentDialog />
      </div>
      <BusinessInvestmentList />
    </div>
  );
}