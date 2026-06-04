import { NextRequest, NextResponse } from 'next/server';
import { familySupportSchema } from '@/lib/validation';
import { seedData } from '@/lib/seed-data';

const DEMO_MODE = process.env.NEXT_PUBLIC_DEMO_MODE === 'true';

export async function GET(request: NextRequest) {
  try {
    if (DEMO_MODE) {
      return NextResponse.json({ data: seedData.familySupport });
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

    const support = await prisma.familySupport.findMany({
      where: { userId: user.id },
      orderBy: { date: 'desc' },
    });

    return NextResponse.json({ data: support });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch family support' },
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
        id: `fs-demo-${Date.now()}`,
        createdAt: new Date(),
        updatedAt: new Date(),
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
    const validatedData = familySupportSchema.parse(body);

    const support = await prisma.familySupport.create({
      data: {
        ...validatedData,
        userId: user.id,
      },
    });

    return NextResponse.json(support, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create family support entry' },
      { status: 500 }
    );
  }
}


