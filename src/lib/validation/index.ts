import { z } from 'zod';
import {
  INCOME_CATEGORIES,
  EXPENSE_CATEGORIES,
  BILL_FREQUENCIES,
  BILL_STATUSES,
  FAMILY_SUPPORT_TYPES,
  SELF_INVESTMENT_CATEGORIES,
  BUSINESS_INVESTMENT_CATEGORIES,
} from '@/constants';

export const incomeSchema = z.object({
  amount: z.number().positive('Amount must be positive'),
  source: z.string().min(1, 'Source is required'),
  date: z.preprocess((arg) => new Date(arg as string), z.date()),
  category: z.enum(INCOME_CATEGORIES),
  notes: z.string().optional(),
});

export const expenseSchema = z.object({
  amount: z.number().positive('Amount must be positive'),
  date: z.preprocess((arg) => new Date(arg as string), z.date()),
  category: z.enum(EXPENSE_CATEGORIES),
  description: z.string().optional(),
});

export const recurringBillSchema = z.object({
  name: z.string().min(1, 'Bill name is required'),
  amount: z.number().positive('Amount must be positive'),
  dueDate: z.preprocess((arg) => new Date(arg as string), z.date()),
  frequency: z.enum(BILL_FREQUENCIES),
  autoGenerate: z.boolean().optional().default(false),
  status: z.enum(BILL_STATUSES).optional().default('Pending'),
});

export const familySupportSchema = z.object({
  amount: z.number().positive('Amount must be positive'),
  date: z.preprocess((arg) => new Date(arg as string), z.date()),
  type: z.enum(FAMILY_SUPPORT_TYPES),
  monthlyGoal: z.number().positive('Monthly goal must be positive'),
  notes: z.string().optional(),
});

export const savingsGoalSchema = z.object({
  name: z.string().min(1, 'Goal name is required'),
  targetAmount: z.number().positive('Target amount must be positive'),
  deadline: z.preprocess((arg) => (arg ? new Date(arg as string) : undefined), z.date().optional()),
});

export const contributeToGoalSchema = z.object({
  amount: z.number().positive('Contribution amount must be positive'),
  notes: z.string().optional(),
});

export const selfInvestmentSchema = z.object({
  amount: z.number().positive('Amount must be positive'),
  date: z.preprocess((arg) => new Date(arg as string), z.date()),
  category: z.enum(SELF_INVESTMENT_CATEGORIES),
  description: z.string().optional(),
});

export const businessInvestmentSchema = z.object({
  amount: z.number().positive('Amount must be positive'),
  date: z.preprocess((arg) => new Date(arg as string), z.date()),
  category: z.enum(BUSINESS_INVESTMENT_CATEGORIES),
  description: z.string().optional(),
});

export const budgetAllocationSchema = z.object({
  weeklyIncome: z.number().positive('Weekly income must be positive'),
  parents: z.number().min(0),
  billsFund: z.number().min(0),
  food: z.number().min(0),
  savings: z.number().min(0),
  business: z.number().min(0),
  learning: z.number().min(0),
});

export const recurringIncomeSchema = z.object({
  name: z.string().min(1, 'Income name is required'),
  amount: z.number().positive('Amount must be positive'),
  frequency: z.enum(BILL_FREQUENCIES),
  startDate: z.preprocess((arg) => new Date(arg as string), z.date()),
  endDate: z.preprocess((arg) => (arg ? new Date(arg as string) : undefined), z.date().optional()),
  autoGenerate: z.boolean().optional().default(false),
  status: z.enum(['Active', 'Paused', 'Cancelled'] as const).optional().default('Active'),
});