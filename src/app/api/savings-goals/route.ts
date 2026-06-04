import { NextRequest, NextResponse } from 'next/server';
import { savingsGoalSchema } from '@/lib/validation';
import { seedData } from '@/lib/seed-data';

const DEMO_MODE = process.env.NEXT_PUBLIC_DEMO_MODE === 'true';

export async function GET(request: NextRequest) {
  try {
    if (DEMO_MODE) {
      return NextResponse.json({ data: seedData.savingsGoals });
    }

    const { prisma } = await import('@/lib/prisma');
    const { auth } = await import('@clerk/nextjs/server');
    const { userId } = await await auth();
    
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { clerkId: userId },
    });

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const goals = await prisma.savingsGoal.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ data: goals });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch savings goals' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    if (DEMO_MODE) {
      const body = await request.json().catch(() => ({}));
      return NextResponse.json({ 
        ...body, 
        id: `sg-demo-${Date.now()}`,
        currentAmount: 0,
        createdAt: new Date(),
        updatedAt: new Date(),
      }, { status: 201 });
    }

    const { prisma } = await import('@/lib/prisma');
    const { auth } = await import('@clerk/nextjs/server');
    const { userId } = await await auth();
    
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
    const validatedData = savingsGoalSchema.parse(body);

    const goal = await prisma.savingsGoal.create({
      data: {
        ...validatedData,
        userId: user.id,
      },
    });

    return NextResponse.json(goal, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create savings goal' },
      { status: 500 }
    );
  }
}



