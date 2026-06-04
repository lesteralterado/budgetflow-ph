import { NextRequest, NextResponse } from 'next/server';
import { seedData } from '@/lib/seed-data';

const DEMO_MODE = process.env.NEXT_PUBLIC_DEMO_MODE === 'true';

export async function GET(request: NextRequest) {
  try {
    if (DEMO_MODE) {
      return NextResponse.json({ data: seedData.cashFlowForecast });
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

    const forecasts = await prisma.cashFlowForecast.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ data: forecasts });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch forecasts' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    if (DEMO_MODE) {
      const body = await request.json().catch(() => ({}));
      return NextResponse.json({ 
        ...seedData.cashFlowForecast[0],
        id: `cf-demo-${Date.now()}`,
        forecastType: body.forecastType || '30_days',
      }, { status: 201 });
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

    const body = await request.json();
    const { forecastType } = body;

    const now = new Date();
    let days = 7;
    if (forecastType === '30_days') days = 30;
    if (forecastType === '90_days') days = 90;

    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + days);

    const [income, expenses] = await Promise.all([
      prisma.income.findMany({
        where: {
          userId: user.id,
          date: { lte: futureDate },
        },
      }),
      prisma.expense.findMany({
        where: {
          userId: user.id,
          date: { lte: futureDate },
        },
      }),
    ]);

    const expectedIncome = income.reduce(
      (sum, i) => sum + Number(i.amount),
      0
    );
    const expectedExpenses = expenses.reduce(
      (sum, e) => sum + Number(e.amount),
      0
    );
    const projectedBalance = expectedIncome - expectedExpenses;

    const forecast = await prisma.cashFlowForecast.create({
      data: {
        userId: user.id,
        forecastType,
        expectedIncome,
        expectedExpenses,
        projectedBalance,
        forecastDate: futureDate,
      },
    });

    return NextResponse.json(forecast, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create forecast' },
      { status: 500 }
    );
  }
}


