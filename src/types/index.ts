export type IncomeCategory = 'weekly' | 'monthly' | 'bonus' | 'freelance';

export type ExpenseCategory =
  | 'Food'
  | 'Transportation'
  | 'Bills'
  | 'Family'
  | 'Business'
  | 'Education'
  | 'Entertainment'
  | 'Emergency'
  | 'Others';

export type BillFrequency = 'weekly' | 'monthly' | 'yearly';

export type BillStatus = 'Paid' | 'Pending' | 'Overdue';

export type FamilySupportType = 'Parents' | 'Family Contributions' | 'Allowances';

export type SelfInvestmentCategory =
  | 'Courses'
  | 'Books'
  | 'Certificates'
  | 'AI Tools'
  | 'Software Subscriptions';

export type BusinessInvestmentCategory =
  | 'Hosting'
  | 'Domains'
  | 'Marketing'
  | 'Ads'
  | 'Design Assets'
  | 'Software';

export type ForecastType = '7_days' | '30_days' | '90_days';

export type NotificationType =
  | 'bill_due'
  | 'budget_review'
  | 'savings_progress'
  | 'expense_alert'
  | 'income_reminder';

export interface User {
  id: string;
  clerkId: string;
  email: string;
  firstName?: string | null;
  lastName?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface Income {
  id: string;
  userId: string;
  amount: number;
  source: string;
  date: Date;
  category: IncomeCategory;
  notes?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface Expense {
  id: string;
  userId: string;
  amount: number;
  date: Date;
  category: ExpenseCategory;
  description?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface RecurringBill {
  id: string;
  userId: string;
  name: string;
  amount: number;
  dueDate: Date;
  frequency: BillFrequency;
  autoGenerate: boolean;
  status: BillStatus;
  createdAt: Date;
  updatedAt: Date;
}

export interface RecurringIncome {
  id: string;
  userId: string;
  name: string;
  amount: number;
  frequency: BillFrequency;
  startDate: Date;
  endDate?: Date | null;
  autoGenerate: boolean;
  status: 'Active' | 'Paused' | 'Cancelled';
  createdAt: Date;
  updatedAt: Date;
}

export interface FamilySupport {
  id: string;
  userId: string;
  amount: number;
  date: Date;
  type: FamilySupportType;
  monthlyGoal: number;
  notes?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface SavingsGoal {
  id: string;
  userId: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline?: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface SelfInvestment {
  id: string;
  userId: string;
  amount: number;
  date: Date;
  category: SelfInvestmentCategory;
  description?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface BusinessInvestment {
  id: string;
  userId: string;
  amount: number;
  date: Date;
  category: BusinessInvestmentCategory;
  description?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface BudgetAllocation {
  id: string;
  userId: string;
  weekStart: Date;
  weeklyIncome: number;
  parents: number;
  billsFund: number;
  food: number;
  savings: number;
  business: number;
  learning: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface FinancialHealthScore {
  id: string;
  userId: string;
  score: number;
  savingsRate: number;
  debtRatio: number;
  emergencyFund: number;
  billPayments: number;
  budgetCompliance: number;
  calculatedAt: Date;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: NotificationType;
  isRead: boolean;
  createdAt: Date;
}

export interface CashFlowForecast {
  id: string;
  userId: string;
  forecastType: ForecastType;
  expectedIncome: number;
  expectedExpenses: number;
  projectedBalance: number;
  forecastDate: Date;
  createdAt: Date;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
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
