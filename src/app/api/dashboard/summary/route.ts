import { NextRequest, NextResponse } from 'next/server';
import { seedData } from '@/lib/seed-data';

const DEMO_MODE = process.env.NEXT_PUBLIC_DEMO_MODE === 'true';

export async function GET(request: NextRequest) {
  try {
    if (DEMO_MODE) {
      return NextResponse.json(seedData.dashboardSummary());
    }

    const { prisma } = await import('@/lib/prisma');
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

    const [incomeResult, expenseResult, savingsGoals, familySupport] = await Promise.all([
      prisma.income.findMany({
        where: { userId: user.id, date: { gte: firstDayOfMonth } },
      }),
      prisma.expense.findMany({
        where: { userId: user.id, date: { gte: firstDayOfMonth } },
      }),
      prisma.savingsGoal.findMany({
        where: { userId: user.id },
      }),
      prisma.familySupport.findMany({
        where: { userId: user.id },
      }),
    ]);

    const monthlyIncome = incomeResult.reduce(
      (sum, income) => sum + Number(income.amount),
      0
    );
    const monthlyExpenses = expenseResult.reduce(
      (sum, expense) => sum + Number(expense.amount),
      0
    );

    const totalSavings = savingsGoals.reduce(
      (sum, goal) => sum + Number(goal.currentAmount),
      0
    );

    const businessFund = expenseResult
      .filter((e) => e.category === 'Business')
      .reduce((sum, e) => sum + Number(e.amount), 0);

    const learningFund = expenseResult
      .filter((e) => ['Education', 'Entertainment'].includes(e.category))
      .reduce((sum, e) => sum + Number(e.amount), 0);

    const familySupportTotal = familySupport.reduce(
      (sum, support) => sum + Number(support.amount),
      0
    );

    const familySupportGoal = familySupport[0]?.monthlyGoal || 4000;

    return NextResponse.json({
      monthlyIncome,
      monthlyExpenses,
      totalSavings,
      businessFund,
      learningFund,
      familySupportTotal,
      familySupportGoal,
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch dashboard summary' },
      { status: 500 }
    );
  }
}


