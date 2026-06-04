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
      const item = seedData.income.find(e => e.id === id);
      if (!item) return NextResponse.json({ error: 'Income not found' }, { status: 404 });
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

    const income = await prisma.income.findFirst({
      where: { id, userId: user.id },
    });

    if (!income) {
      return NextResponse.json({ error: 'Income not found' }, { status: 404 });
    }

    return NextResponse.json(income);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch income' },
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
      const item = seedData.income.find(e => e.id === id);
      if (!item) return NextResponse.json({ error: 'Income not found' }, { status: 404 });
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
    const income = await prisma.income.updateMany({
      where: { id, userId: user.id },
      data: body,
    });

    if (income.count === 0) {
      return NextResponse.json({ error: 'Income not found' }, { status: 404 });
    }

    const updated = await prisma.income.findUnique({
      where: { id },
    });

    return NextResponse.json(updated);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to update income' },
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

    const deleted = await prisma.income.deleteMany({
      where: { id, userId: user.id },
    });

    if (deleted.count === 0) {
      return NextResponse.json({ error: 'Income not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to delete income' },
      { status: 500 }
    );
  }
}
