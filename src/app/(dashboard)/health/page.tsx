'use client';

import { useQuery, useMutation } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';

export default function HealthPage() {
  const { data: score, isLoading } = useQuery({
    queryKey: ['financial-health'],
    queryFn: () => api.financialHealth.get(),
  });

   const { mutate, isPending } = useMutation({
     mutationKey: ['financial-health', 'calculate'],
     mutationFn: () => api.financialHealth.calculate(),
   });

  const getScoreLabel = (score: number) => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Good';
    if (score >= 40) return 'Fair';
    return 'Needs Improvement';
  };

  const handleCalculate = () => {
    mutate();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Financial Health Score</h1>
        <Button onClick={handleCalculate} disabled={isPending}>
          {isPending ? 'Calculating...' : 'Calculate Score'}
        </Button>
      </div>

      {isLoading ? (
        <Skeleton className="h-64 w-full" />
      ) : score ? (
        <div className="space-y-6">
          <div className="text-center">
            <div className="inline-block rounded-full bg-primary/10 p-8">
              <span className="text-5xl font-bold">{score.score}</span>
              <span className="text-muted-foreground">/100</span>
            </div>
            <p className="mt-2 text-lg font-semibold">
              {getScoreLabel(score.score)}
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold">Score Breakdown</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span>Savings Rate</span>
                <span>{Math.round(score.savingsRate)}%</span>
              </div>
              <div className="h-2 w-full rounded-full bg-muted">
                <div
                  className="h-2 rounded-full bg-primary"
                  style={{ width: `${Math.min(score.savingsRate / 2, 100)}%` }}
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between">
                <span>Bill Payments</span>
                <span>{score.billPayments}/20</span>
              </div>
              <div className="h-2 w-full rounded-full bg-muted">
                <div
                  className="h-2 rounded-full bg-primary"
                  style={{ width: `${(score.billPayments / 20) * 100}%` }}
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between">
                <span>Budget Compliance</span>
                <span>{score.budgetCompliance}/20</span>
              </div>
              <div className="h-2 w-full rounded-full bg-muted">
                <div
                  className="h-2 rounded-full bg-primary"
                  style={{ width: `${(score.budgetCompliance / 20) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      ) : (
        <p className="text-center text-muted-foreground">
          No financial health score calculated yet.
        </p>
      )}
    </div>
  );
}