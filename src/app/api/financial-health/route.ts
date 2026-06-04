import { NextRequest, NextResponse } from 'next/server';
import { seedData } from '@/lib/seed-data';

const DEMO_MODE = process.env.NEXT_PUBLIC_DEMO_MODE === 'true';

export async function GET(request: NextRequest) {
  try {
    if (DEMO_MODE) {
      return NextResponse.json(seedData.financialHealth);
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

    const score = await prisma.financialHealthScore.findFirst({
      where: { userId: user.id },
      orderBy: { calculatedAt: 'desc' },
    });

    if (!score) {
      return NextResponse.json({ score: null });
    }

    return NextResponse.json(score);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch financial health score' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    if (DEMO_MODE) {
      return NextResponse.json(seedData.financialHealth);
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
    const threeMonthsAgo = new Date();
    threeMonthsAgo.setMonth(threeMonthsAgo.getMonth() - 3);

    const [income, expenses, savingsGoals, recurringBills] = await Promise.all([
      prisma.income.findMany({
        where: { userId: user.id, date: { gte: threeMonthsAgo } },
      }),
      prisma.expense.findMany({
        where: { userId: user.id, date: { gte: threeMonthsAgo } },
      }),
      prisma.savingsGoal.findMany({
        where: { userId: user.id },
      }),
      prisma.recurringBill.findMany({
        where: { userId: user.id },
      }),
    ]);

    const totalIncome = income.reduce(
      (sum, i) => sum + Number(i.amount),
      0
    );
    const totalExpenses = expenses.reduce(
      (sum, e) => sum + Number(e.amount),
      0
    );
    const totalSavings = savingsGoals.reduce(
      (sum, g) => sum + Number(g.currentAmount),
      0
    );

    const savingsRate = totalIncome > 0 ? (totalSavings / totalIncome) * 100 : 0;
    const debtRatio = totalIncome > 0 ? (totalExpenses / totalIncome) * 100 : 0;
    const emergencyFund = Math.min(
      (totalSavings / (totalExpenses / 3)) * 100,
      100
    );

    const paidBills = recurringBills.filter(
      (b) => b.status === 'Paid'
    ).length;
    const billPayments =
      recurringBills.length > 0 ? (paidBills / recurringBills.length) * 20 : 20;

    const budgetCompliance = savingsRate > 10 ? Math.min(savingsRate, 20) : 5;

    const score = Math.round(savingsRate + billPayments + emergencyFund + budgetCompliance);

    const healthScore = await prisma.financialHealthScore.create({
      data: {
        userId: user.id,
        score: Math.min(Math.max(score, 0), 100),
        savingsRate,
        debtRatio,
        emergencyFund,
        billPayments,
        budgetCompliance,
      },
    });

    return NextResponse.json(healthScore);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to calculate financial health score' },
      { status: 500 }
    );
  }
}


