export const INCOME_CATEGORIES = [
  'weekly',
  'monthly',
  'bonus',
  'freelance',
] as const;

export const EXPENSE_CATEGORIES = [
  'Food',
  'Transportation',
  'Bills',
  'Family',
  'Business',
  'Education',
  'Entertainment',
  'Emergency',
  'Others',
] as const;

export const BILL_FREQUENCIES = ['weekly', 'monthly', 'yearly'] as const;

export const BILL_STATUSES = ['Paid', 'Pending', 'Overdue'] as const;

export const FAMILY_SUPPORT_TYPES = ['Parents', 'Family Contributions', 'Allowances'] as const;

export const SELF_INVESTMENT_CATEGORIES = [
  'Courses',
  'Books',
  'Certificates',
  'AI Tools',
  'Software Subscriptions',
] as const;

export const BUSINESS_INVESTMENT_CATEGORIES = [
  'Hosting',
  'Domains',
  'Marketing',
  'Ads',
  'Design Assets',
  'Software',
] as const;

export const FORECAST_TYPES = ['7_days', '30_days', '90_days'] as const;

export const NOTIFICATION_TYPES = [
  'bill_due',
  'budget_review',
  'savings_progress',
  'expense_alert',
  'income_reminder',
] as const;

export const PH_CURRENCY = '₱';

export const BUDGET_ALLOCATION_PERCENTAGES = {
  parents: 30,
  billsFund: 20,
  food: 15,
  savings: 15,
  business: 10,
  learning: 10,
} as const;