import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { DashboardCharts } from '@/types/form';

export function useDashboardCharts() {
  return useQuery({
    queryKey: ['dashboard', 'charts'],
    queryFn: () => api.dashboard.charts(),
  });
}