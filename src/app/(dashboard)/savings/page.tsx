import SavingsGoalsList from '@/components/savings/savings-goals-list';
import AddSavingsGoalDialog from '@/components/savings/add-savings-goal-dialog';

export default function SavingsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Savings Goals</h1>
        <AddSavingsGoalDialog />
      </div>
      <SavingsGoalsList />
    </div>
  );
}