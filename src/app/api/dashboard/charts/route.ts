import { NextRequest, NextResponse } from 'next/server';
import { seedData } from '@/lib/seed-data';
import type { ExpenseCategory } from '@/types';

const DEMO_MODE = process.env.NEXT_PUBLIC_DEMO_MODE === 'true';

export async function GET(request: NextRequest) {
  try {
    if (DEMO_MODE) {
      return NextResponse.json(seedData.dashboardCharts());
    }

    const prisma = (await import('@/lib/prisma')).prisma;
    const { auth } = await import('@clerk/nextjs/server');
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { clerkId: userId },
    });

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const now = new Date();
    const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    const expenses = await prisma.expense.findMany({
      where: { userId: user.id, date: { gte: firstDayOfMonth } },
    });

    const expenseByCategory: Record<string, number> = {};
    const expenseCategories: string[] = [
      'Food',
      'Transportation',
      'Bills',
      'Family',
      'Business',
      'Education',
      'Entertainment',
      'Emergency',
      'Others',
    ];

    expenseCategories.forEach((cat) => {
      expenseByCategory[cat] = 0;
    });

    expenses.forEach((expense) => {
      const cat = expense.category as string;
      if (cat in expenseByCategory) {
        expenseByCategory[cat] += Number(expense.amount);
      }
    });

    const weeklyCashFlow = [];
    for (let i = 0; i < 4; i++) {
      const weekStart = new Date(firstDayOfMonth);
      weekStart.setDate(weekStart.getDate() + i * 7);
      const weekEnd = new Date(weekStart);
      weekEnd.setDate(weekEnd.getDate() + 6);

      const weekIncome = await prisma.income.findMany({
        where: {
          userId: user.id,
          date: { gte: weekStart, lte: weekEnd },
        },
      });

      const weekExpenses = await prisma.expense.findMany({
        where: {
          userId: user.id,
          date: { gte: weekStart, lte: weekEnd },
        },
      });

      weeklyCashFlow.push({
        week: `Week ${i + 1}`,
        income: weekIncome.reduce((sum, i) => sum + Number(i.amount), 0),
        expenses: weekExpenses.reduce((sum, e) => sum + Number(e.amount), 0),
      });
    }

    const savingsGoals = await prisma.savingsGoal.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: 'asc' },
    });

    const savingsGrowth = savingsGoals.map((goal) => ({
      date: goal.createdAt.toISOString(),
      amount: Number(goal.currentAmount),
    }));

    return NextResponse.json({
      expenseByCategory: expenseByCategory as Record<ExpenseCategory, number>,
      weeklyCashFlow,
      savingsGrowth,
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch chart data' },
      { status: 500 }
    );
  }
}
