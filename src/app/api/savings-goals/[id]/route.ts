import { NextRequest, NextResponse } from 'next/server';
import { seedData } from '@/lib/seed-data';

const DEMO_MODE = process.env.NEXT_PUBLIC_DEMO_MODE === 'true';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    if (DEMO_MODE) {
      const item = seedData.savingsGoals.find(e => e.id === id);
      if (!item) return NextResponse.json({ error: 'Savings goal not found' }, { status: 404 });
      return NextResponse.json(item);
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

    const goal = await prisma.savingsGoal.findFirst({
      where: { id, userId: user.id },
    });

    if (!goal) {
      return NextResponse.json({ error: 'Savings goal not found' }, { status: 404 });
    }

    return NextResponse.json(goal);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch savings goal' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    if (DEMO_MODE) {
      const body = await request.json().catch(() => ({}));
      const item = seedData.savingsGoals.find(e => e.id === id);
      if (!item) return NextResponse.json({ error: 'Savings goal not found' }, { status: 404 });
      return NextResponse.json({ ...item, ...body, updatedAt: new Date() });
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
    const goal = await prisma.savingsGoal.updateMany({
      where: { id, userId: user.id },
      data: body,
    });

    if (goal.count === 0) {
      return NextResponse.json({ error: 'Savings goal not found' }, { status: 404 });
    }

    const updated = await prisma.savingsGoal.findUnique({
      where: { id },
    });

    return NextResponse.json(updated);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to update savings goal' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    if (DEMO_MODE) {
      return NextResponse.json({ success: true });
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

    const deleted = await prisma.savingsGoal.deleteMany({
      where: { id, userId: user.id },
    });

    if (deleted.count === 0) {
      return NextResponse.json({ error: 'Savings goal not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to delete savings goal' },
      { status: 500 }
    );
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    if (DEMO_MODE) {
      const item = seedData.savingsGoals.find(e => e.id === id);
      if (!item) return NextResponse.json({ error: 'Savings goal not found' }, { status: 404 });
      const body = await request.json().catch(() => ({}));
      return NextResponse.json({ ...item, currentAmount: item.currentAmount + (body.amount || 0), updatedAt: new Date() });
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
    const { amount } = body;

    const goal = await prisma.savingsGoal.updateMany({
      where: { id, userId: user.id },
      data: {
        currentAmount: {
          increment: amount,
        },
      },
    });

    if (goal.count === 0) {
      return NextResponse.json({ error: 'Savings goal not found' }, { status: 404 });
    }

    const updated = await prisma.savingsGoal.findUnique({
      where: { id },
    });

    return NextResponse.json(updated);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to contribute to savings goal' },
      { status: 500 }
    );
  }
}
