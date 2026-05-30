# BudgetFlow PH

A Progressive Web App (PWA) for budget tracking, designed for Filipino employees and freelancers.

## Features

- **Income Management**: Track weekly, monthly, bonus, and freelance income
- **Expense Tracking**: Categorize spending (Food, Transportation, Bills, etc.)
- **Recurring Bills**: Manage scheduled payments with reminders
- **Family Support**: Track contributions to parents and family
- **Savings Goals**: Set and track target-based savings
- **Self-Investment**: Record education and skill development expenses
- **Business Investment**: Track business-related investments
- **Weekly Budget Planner**: Auto-allocate weekly income based on percentages
- **Cash Flow Forecasting**: 7, 30, and 90-day projections
- **Financial Health Score**: Track your financial wellness

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript, TailwindCSS
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: Clerk
- **Charts**: Recharts

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables:
   ```bash
   cp .env.example .env.local
   ```
4. Set up the database:
   ```bash
   npx prisma generate
   npx prisma db push
   ```
5. Run the development server:
   ```bash
   npm run dev
   ```

## Environment Variables

- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` - Clerk publishable key
- `CLERK_SECRET_KEY` - Clerk secret key
- `DATABASE_URL` - PostgreSQL connection string

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run typecheck` - Run TypeScript type checking
- `npm run db:generate` - Generate Prisma client
- `npm run db:push` - Push schema to database
- `npm run db:studio` - Open Prisma Studio

## License

MIT