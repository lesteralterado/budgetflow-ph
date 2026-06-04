import { NextRequest, NextResponse } from 'next/server';
import { incomeSchema } from '@/lib/validation';
import { seedData } from '@/lib/seed-data';

const DEMO_MODE = process.env.NEXT_PUBLIC_DEMO_MODE === 'true';

export async function GET(request: NextRequest) {
  try {
    if (DEMO_MODE) {
      return NextResponse.json({ data: seedData.income });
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

    const income = await prisma.income.findMany({
      where: { userId: user.id },
      orderBy: { date: 'desc' },
    });

    return NextResponse.json({ data: income });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch income' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    if (DEMO_MODE) {
      const body = await request.json().catch(() => ({}));
      return NextResponse.json({ 
        ...seedData.income[0], 
        ...body,
        id: `inc-demo-${Date.now()}`,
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
    const validatedData = incomeSchema.parse(body);

    // Convert string dates to Date objects
    const data = {
      ...validatedData,
      date: new Date(validatedData.date),
    };

    const income = await prisma.income.create({
      data: {
        ...data,
        userId: user.id,
      },
    });

    return NextResponse.json(income, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create income' },
      { status: 500 }
    );
  }
}


