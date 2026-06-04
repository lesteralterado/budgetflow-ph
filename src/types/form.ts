import {
  IncomeCategory,
  ExpenseCategory,
  BillFrequency,
  BillStatus,
  FamilySupportType,
  SelfInvestmentCategory,
  BusinessInvestmentCategory,
} from '@/types';

export interface IncomeFormData {
  amount: number;
  source: string;
  date: Date;
  category: IncomeCategory;
  notes?: string;
}

export interface ExpenseFormData {
  amount: number;
  date: Date;
  category: ExpenseCategory;
  description?: string;
}

export interface RecurringBillFormData {
  name: string;
  amount: number;
  dueDate: Date;
  frequency: BillFrequency;
  autoGenerate?: boolean;
  status?: BillStatus;
}

export interface RecurringIncomeFormData {
  name: string;
  amount: number;
  frequency: BillFrequency;
  startDate: Date;
  endDate?: Date;
  autoGenerate?: boolean;
  status?: 'Active' | 'Paused' | 'Cancelled';
}

export interface FamilySupportFormData {
  amount: number;
  date: Date;
  type: FamilySupportType;
  monthlyGoal: number;
  notes?: string;
}

export interface SavingsGoalFormData {
  name: string;
  targetAmount: number;
  deadline?: Date;
}

export interface SelfInvestmentFormData {
  amount: number;
  date: Date;
  category: SelfInvestmentCategory;
  description?: string;
}

export interface BusinessInvestmentFormData {
  amount: number;
  date: Date;
  category: BusinessInvestmentCategory;
  description?: string;
}

export interface BudgetAllocationFormData {
  weeklyIncome: number;
  parents: number;
  billsFund: number;
  food: number;
  savings: number;
  business: number;
  learning: number;
}

export interface ExpenseSummary {
  totalExpenses: number;
  byCategory: Record<ExpenseCategory, number>;
  byMonth: Record<string, number>;
}

export interface DashboardCharts {
  expenseByCategory: Record<ExpenseCategory, number>;
  weeklyCashFlow: Array<{ week: string; income: number; expenses: number }>;
  savingsGrowth: Array<{ date: string; amount: number }>;
}

export interface DashboardSummary {
  monthlyIncome: number;
  monthlyExpenses: number;
  totalSavings: number;
  businessFund: number;
  learningFund: number;
  familySupportTotal: number;
  familySupportGoal: number;
}
