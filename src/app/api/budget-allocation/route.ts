import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { auth } from '@clerk/nextjs/server';
import { budgetAllocationSchema } from '@/lib/validation';
import { getWeekStart } from '@/lib/utils';

const DEMO_MODE = process.env.NEXT_PUBLIC_DEMO_MODE === 'true';

export async function GET(request: NextRequest) {
  try {
    if (DEMO_MODE) {
      return NextResponse.json({ data: [
        {
          id: 'ba-demo-1',
          userId: 'demo-user-123',
          weekStart: new Date(),
          weeklyIncome: 33000,
          parents: 4000,
          billsFund: 8500,
          food: 4500,
          savings: 10000,
          business: 5000,
          learning: 3000,
          createdAt: new Date(),
          updatedAt: new Date(),
        }
      ]});
    }

    const { userId } = auth();
    
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { clerkId: userId },
    });

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const allocations = await prisma.budgetAllocation.findMany({
      where: { userId: user.id },
      orderBy: { weekStart: 'desc' },
    });

    return NextResponse.json({ data: allocations });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch budget allocations' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  if (DEMO_MODE) {
    const body = await request.json();
    return NextResponse.json({ 
      ...body, 
      id: `ba-demo-${Date.now()}`,
      weekStart: new Date(),
      createdAt: new Date(),
      updatedAt: new Date(),
    }, { status: 201 });
  }

  try {
    const { userId } = auth();
    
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
    const validatedData = budgetAllocationSchema.parse(body);

    const weekStart = getWeekStart();

    const allocation = await prisma.budgetAllocation.create({
      data: {
        ...validatedData,
        weekStart,
        userId: user.id,
      },
    });

    return NextResponse.json(allocation, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create budget allocation' },
      { status: 500 }
    );
  }
}