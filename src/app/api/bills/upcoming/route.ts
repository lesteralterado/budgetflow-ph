import { NextRequest, NextResponse } from 'next/server';
import { seedData } from '@/lib/seed-data';

const DEMO_MODE = process.env.NEXT_PUBLIC_DEMO_MODE === 'true';

export async function GET(request: NextRequest) {
  try {
    if (DEMO_MODE) {
      return NextResponse.json({ data: seedData.bills.filter(b => b.status === 'Pending') });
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
    const nextWeek = new Date();
    nextWeek.setDate(nextWeek.getDate() + 7);

    const bills = await prisma.recurringBill.findMany({
      where: {
        userId: user.id,
        dueDate: { gte: now, lte: nextWeek },
        status: 'Pending',
      },
      orderBy: { dueDate: 'asc' },
    });

    return NextResponse.json({ data: bills });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch upcoming bills' },
      { status: 500 }
    );
  }
}


