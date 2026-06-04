import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';

export function useDashboardCharts() {
  return useQuery({
    queryKey: ['dashboard', 'charts'],
    queryFn: () => api.dashboard.charts(),
    retry: 1,
    staleTime: 5 * 60 * 1000,
    throwOnError: false,
  });
}