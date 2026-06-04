import { NextRequest, NextResponse } from 'next/server';
import { recurringIncomeSchema } from '@/lib/validation';
import { seedData } from '@/lib/seed-data';

const DEMO_MODE = process.env.NEXT_PUBLIC_DEMO_MODE === 'true';

export async function GET(request: NextRequest) {
  try {
    if (DEMO_MODE) {
      return NextResponse.json({ data: seedData.recurringIncome || [] });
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

    const recurringIncome = await prisma.recurringIncome.findMany({
      where: { userId: user.id },
      orderBy: { startDate: 'desc' },
    });

    return NextResponse.json({ data: recurringIncome });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch recurring income' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    if (DEMO_MODE) {
      const body = await request.json().catch(() => ({}));
      return NextResponse.json({ 
        ...(seedData.recurringIncome[0] || {}),
        ...body,
        id: `rec-inc-demo-${Date.now()}`,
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
    const validatedData = recurringIncomeSchema.parse(body);

    // Convert string dates to Date objects
    const data = {
      ...validatedData,
      startDate: new Date(validatedData.startDate),
      endDate: validatedData.endDate ? new Date(validatedData.endDate) : undefined,
    };

    const recurringIncome = await prisma.recurringIncome.create({
      data: {
        ...data,
        userId: user.id,
      },
    });

    return NextResponse.json(recurringIncome, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create recurring income' },
      { status: 500 }
    );
  }
}