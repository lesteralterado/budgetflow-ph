'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatCurrency } from '@/lib/utils';
import { useMutation, useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { Skeleton } from '@/components/ui/skeleton';

export default function ForecastPage() {
  const [forecastType, setForecastType] = useState<'7_days' | '30_days' | '90_days'>('7_days');

  const { data: forecasts, isLoading } = useQuery({
    queryKey: ['cash-flow-forecast'],
    queryFn: () => api.cashFlowForecast.getAll(),
    select: (data) => data.data,
  });

  const { mutate, isPending } = useMutation({
    mutationFn: api.cashFlowForecast.create,
  });

  const handleGenerateForecast = () => {
    mutate(forecastType);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Cash Flow Forecast</h1>
        <Button onClick={handleGenerateForecast} disabled={isPending}>
          {isPending ? 'Generating...' : 'Generate Forecast'}
        </Button>
      </div>

      <div className="flex space-x-2">
        {(['7_days', '30_days', '90_days'] as const).map((type) => (
          <Button
            key={type}
            variant={forecastType === type ? 'default' : 'outline'}
            onClick={() => setForecastType(type)}
          >
            {type.replace('_', ' ')}
          </Button>
        ))}
      </div>

      {isLoading ? (
        <Skeleton className="h-64 w-full" />
      ) : forecasts && forecasts.length > 0 ? (
        forecasts.map((forecast) => (
          <Card key={forecast.id}>
            <CardHeader>
              <CardTitle className="capitalize">
                {forecast.forecastType.replace('_', ' ')} Forecast
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3">
                <div>
                  <p className="text-sm text-muted-foreground">Expected Income</p>
                  <p className="text-xl font-bold">
                    {formatCurrency(forecast.expectedIncome)}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Expected Expenses</p>
                  <p className="text-xl font-bold">
                    {formatCurrency(forecast.expectedExpenses)}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Projected Balance</p>
                  <p className="text-xl font-bold">
                    {formatCurrency(forecast.projectedBalance)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))
      ) : (
        <p className="text-center text-muted-foreground">
          No forecast data. Generate a forecast to see projections.
        </p>
      )}
    </div>
  );
}