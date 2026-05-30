import {
  Income,
  Expense,
  RecurringBill,
  FamilySupport,
  SavingsGoal,
  SelfInvestment,
  BusinessInvestment,
  CashFlowForecast,
  FinancialHealthScore,
} from '@/types';
import { DashboardSummary, DashboardCharts, ExpenseSummary } from '@/types/form';

const demoUserId = 'demo-user-123';
const baseDate = new Date();

export const seedData = {
  income: [
    {
      id: 'inc-1',
      userId: demoUserId,
      amount: 25000,
      source: 'Full-time Job',
      date: new Date(baseDate.getFullYear(), baseDate.getMonth(), 1),
      category: 'monthly' as const,
      notes: 'Main salary',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: 'inc-2',
      userId: demoUserId,
      amount: 8000,
      source: 'Freelance Project',
      date: new Date(baseDate.getFullYear(), baseDate.getMonth(), 10),
      category: 'freelance' as const,
      notes: 'Web development',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ] as Income[],

  expenses: [
    {
      id: 'exp-1',
      userId: demoUserId,
      amount: 4500,
      date: new Date(baseDate.getFullYear(), baseDate.getMonth(), 5),
      category: 'Food' as const,
      description: 'Groceries and dining',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: 'exp-2',
      userId: demoUserId,
      amount: 3200,
      date: new Date(baseDate.getFullYear(), baseDate.getMonth(), 3),
      category: 'Transportation' as const,
      description: 'Gas and commute',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: 'exp-3',
      userId: demoUserId,
      amount: 8500,
      date: new Date(baseDate.getFullYear(), baseDate.getMonth(), 8),
      category: 'Bills' as const,
      description: 'Electricity, water, internet',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: 'exp-4',
      userId: demoUserId,
      amount: 6000,
      date: new Date(baseDate.getFullYear(), baseDate.getMonth(), 12),
      category: 'Business' as const,
      description: 'Office supplies',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: 'exp-5',
      userId: demoUserId,
      amount: 4000,
      date: new Date(baseDate.getFullYear(), baseDate.getMonth(), 15),
      category: 'Education' as const,
      description: 'Online course subscription',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ] as Expense[],

  bills: [
    {
      id: 'bill-1',
      userId: demoUserId,
      name: 'Electric Bill',
      amount: 2500,
      dueDate: new Date(baseDate.getFullYear(), baseDate.getMonth(), 15),
      frequency: 'monthly' as const,
      autoGenerate: true,
      status: 'Pending' as const,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: 'bill-2',
      userId: demoUserId,
      name: 'Internet',
      amount: 1500,
      dueDate: new Date(baseDate.getFullYear(), baseDate.getMonth(), 20),
      frequency: 'monthly' as const,
      autoGenerate: true,
      status: 'Paid' as const,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: 'bill-3',
      userId: demoUserId,
      name: 'Phone Bill',
      amount: 800,
      dueDate: new Date(baseDate.getFullYear(), baseDate.getMonth(), 5),
      frequency: 'monthly' as const,
      autoGenerate: false,
      status: 'Paid' as const,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ] as RecurringBill[],

  familySupport: [
    {
      id: 'fs-1',
      userId: demoUserId,
      amount: 4000,
      date: new Date(baseDate.getFullYear(), baseDate.getMonth(), 1),
      type: 'Parents' as const,
      monthlyGoal: 4000,
      notes: 'Monthly allowance support',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ] as FamilySupport[],

  savingsGoals: [
    {
      id: 'sg-1',
      userId: demoUserId,
      name: 'Emergency Fund',
      targetAmount: 50000,
      currentAmount: 32000,
      deadline: new Date(baseDate.getFullYear() + 1, baseDate.getMonth(), 1),
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: 'sg-2',
      userId: demoUserId,
      name: 'Vacation Trip',
      targetAmount: 25000,
      currentAmount: 12000,
      deadline: new Date(baseDate.getFullYear(), baseDate.getMonth() + 6, 1),
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ] as SavingsGoal[],

  selfInvestment: [
    {
      id: 'si-1',
      userId: demoUserId,
      amount: 2500,
      date: new Date(baseDate.getFullYear(), baseDate.getMonth(), 10),
      category: 'AI Tools' as const,
      description: 'ChatGPT Plus subscription',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: 'si-2',
      userId: demoUserId,
      amount: 1500,
      date: new Date(baseDate.getFullYear(), baseDate.getMonth(), 12),
      category: 'Courses' as const,
      description: 'Next.js course',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ] as SelfInvestment[],

  businessInvestment: [
    {
      id: 'bi-1',
      userId: demoUserId,
      amount: 5000,
      date: new Date(baseDate.getFullYear(), baseDate.getMonth(), 2),
      category: 'Hosting' as const,
      description: 'VPS server',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: 'bi-2',
      userId: demoUserId,
      amount: 3000,
      date: new Date(baseDate.getFullYear(), baseDate.getMonth(), 8),
      category: 'Marketing' as const,
      description: 'Google Ads',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ] as BusinessInvestment[],

  cashFlowForecast: [
    {
      id: 'cf-1',
      userId: demoUserId,
      forecastType: '30_days' as const,
      expectedIncome: 33000,
      expectedExpenses: 26200,
      projectedBalance: 6800,
      forecastDate: new Date(baseDate.getTime() + 30 * 24 * 60 * 60 * 1000),
      createdAt: new Date(),
    },
  ] as CashFlowForecast[],

  financialHealth: {
    id: 'fh-1',
    userId: demoUserId,
    score: 78,
    savingsRate: 25,
    debtRatio: 5,
    emergencyFund: 8,
    billPayments: 95,
    budgetCompliance: 82,
    calculatedAt: new Date(),
  } as FinancialHealthScore,

  dashboardSummary(): DashboardSummary {
    return {
      monthlyIncome: 33000,
      monthlyExpenses: 26200,
      totalSavings: 44000,
      businessFund: 100,
      learningFund: 4000,
      familySupportTotal: 4000,
      familySupportGoal: 4000,
    };
  },

  dashboardCharts(): DashboardCharts {
    return {
      expenseByCategory: {
        Food: 4500,
        Transportation: 3200,
        Bills: 2500,
        Family: 4000,
        Business: 6000,
        Education: 1700,
        Entertainment: 1500,
        Emergency: 0,
        Others: 500,
      },
      weeklyCashFlow: [
        { week: 'Week 1', income: 12000, expenses: 11000 },
        { week: 'Week 2', income: 15000, expenses: 8500 },
        { week: 'Week 3', income: 8000, expenses: 7200 },
        { week: 'Week 4', income: 18000, expenses: 9500 },
      ],
      savingsGrowth: [
        { date: 'Jan', amount: 28000 },
        { date: 'Feb', amount: 31000 },
        { date: 'Mar', amount: 35000 },
        { date: 'Apr', amount: 39000 },
        { date: 'May', amount: 42000 },
        { date: 'Jun', amount: 44000 },
      ],
    };
  },

  expenseSummary(): ExpenseSummary {
    return {
      totalExpenses: 26200,
      byCategory: {
        Food: 4500,
        Transportation: 3200,
        Bills: 2500,
        Family: 4000,
        Business: 6000,
        Education: 1700,
        Entertainment: 1500,
        Emergency: 0,
        Others: 500,
      },
      byMonth: {
        '2024-01': 18000,
        '2024-02': 19500,
        '2024-03': 21000,
        '2024-04': 22500,
        '2024-05': 26200,
      },
    };
  },
};