import {
  Income,
  Expense,
  RecurringBill,
  SavingsGoal,
  FamilySupport,
  SelfInvestment,
  BusinessInvestment,
  CashFlowForecast,
  FinancialHealthScore,
  RecurringIncome,
} from '@/types';
import {
  IncomeFormData,
  ExpenseFormData,
  ExpenseSummary,
  RecurringBillFormData,
  SavingsGoalFormData,
  FamilySupportFormData,
  SelfInvestmentFormData,
  BusinessInvestmentFormData,
  DashboardSummary,
  DashboardCharts,
  RecurringIncomeFormData,
} from '@/types/form';

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

export async function apiClient<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  const headers = new Headers(options.headers);

  if (!headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  const response = await fetch(url, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || `API Error: ${response.status}`);
  }

  return response.json();
}

export const api = {
  income: {
    getAll: () => apiClient<{ data: Income[] }>('/income'),
    get: (id: string) => apiClient<Income>(`/income/${id}`),
    create: (data: IncomeFormData) =>
      apiClient<Income>('/income', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    update: (id: string, data: Partial<IncomeFormData>) =>
      apiClient<Income>(`/income/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
      }),
    delete: (id: string) =>
      apiClient<void>(`/income/${id}`, { method: 'DELETE' }),
  },

  expenses: {
    getAll: () => apiClient<{ data: Expense[] }>('/expenses'),
    get: (id: string) => apiClient<Expense>(`/expenses/${id}`),
    create: (data: ExpenseFormData) =>
      apiClient<Expense>('/expenses', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    update: (id: string, data: Partial<ExpenseFormData>) =>
      apiClient<Expense>(`/expenses/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
      }),
    delete: (id: string) =>
      apiClient<void>(`/expenses/${id}`, { method: 'DELETE' }),
    summary: () => apiClient<ExpenseSummary>('/expenses/summary'),
  },

  bills: {
    getAll: () => apiClient<{ data: RecurringBill[] }>('/bills'),
    get: (id: string) => apiClient<RecurringBill>(`/bills/${id}`),
    create: (data: RecurringBillFormData) =>
      apiClient<RecurringBill>('/bills', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    update: (id: string, data: Partial<RecurringBillFormData>) =>
      apiClient<RecurringBill>(`/bills/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
      }),
    delete: (id: string) =>
      apiClient<void>(`/bills/${id}`, { method: 'DELETE' }),
    pay: (id: string) =>
      apiClient<RecurringBill>(`/bills/${id}/pay`, { method: 'POST' }),
    upcoming: () =>
      apiClient<{ data: RecurringBill[] }>('/bills/upcoming'),
  },

  savings: {
    getAll: () => apiClient<{ data: SavingsGoal[] }>('/savings-goals'),
    get: (id: string) => apiClient<SavingsGoal>(`/savings-goals/${id}`),
    create: (data: SavingsGoalFormData) =>
      apiClient<SavingsGoal>('/savings-goals', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    update: (id: string, data: Partial<SavingsGoalFormData>) =>
      apiClient<SavingsGoal>(`/savings-goals/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
      }),
    delete: (id: string) =>
      apiClient<void>(`/savings-goals/${id}`, { method: 'DELETE' }),
    contribute: (id: string, amount: number) =>
      apiClient<SavingsGoal>(`/savings-goals/${id}/contribute`, {
        method: 'POST',
        body: JSON.stringify({ amount }),
      }),
  },

   budgetAllocation: {
     getAll: () => apiClient<{ data: any }>('/budget-allocation'),
     create: (data: any) =>
       apiClient<any>('/budget-allocation', {
         method: 'POST',
         body: JSON.stringify(data),
       }),
   },

   recurringIncome: {
     getAll: () => apiClient<{ data: RecurringIncome[] }>('/recurring-income'),
     get: (id: string) => apiClient<RecurringIncome>(`/recurring-income/${id}`),
     create: (data: RecurringIncomeFormData) =>
       apiClient<RecurringIncome>('/recurring-income', {
         method: 'POST',
         body: JSON.stringify(data),
       }),
     update: (id: string, data: Partial<RecurringIncomeFormData>) =>
       apiClient<RecurringIncome>(`/recurring-income/${id}`, {
         method: 'PUT',
         body: JSON.stringify(data),
       }),
     delete: (id: string) =>
       apiClient<void>(`/recurring-income/${id}`, { method: 'DELETE' }),
   },

   dashboard: {
    summary: () => apiClient<DashboardSummary>('/dashboard/summary'),
    charts: () => apiClient<DashboardCharts>('/dashboard/charts'),
  },

  familySupport: {
    getAll: () => apiClient<{ data: FamilySupport[] }>('/family-support'),
    create: (data: FamilySupportFormData) =>
      apiClient<FamilySupport>('/family-support', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
  },

  selfInvestment: {
    getAll: () => apiClient<{ data: SelfInvestment[] }>('/self-investment'),
    create: (data: SelfInvestmentFormData) =>
      apiClient<SelfInvestment>('/self-investment', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
  },

  businessInvestment: {
    getAll: () => apiClient<{ data: BusinessInvestment[] }>('/business-investment'),
    create: (data: BusinessInvestmentFormData) =>
      apiClient<BusinessInvestment>('/business-investment', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
  },

  cashFlowForecast: {
    getAll: () => apiClient<{ data: CashFlowForecast[] }>('/cash-flow-forecast'),
    create: (forecastType: string) =>
      apiClient<CashFlowForecast>('/cash-flow-forecast', {
        method: 'POST',
        body: JSON.stringify({ forecastType }),
      }),
  },

  financialHealth: {
    get: () => apiClient<FinancialHealthScore | null>('/financial-health'),
    calculate: () =>
      apiClient<FinancialHealthScore>('/financial-health/calculate', {
        method: 'POST',
      }),
  },
};
