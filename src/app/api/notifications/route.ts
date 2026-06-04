import { NextRequest, NextResponse } from 'next/server';

const DEMO_MODE = process.env.NEXT_PUBLIC_DEMO_MODE === 'true';

const seedNotifications = [
  {
    id: 'notif-1',
    userId: 'demo-user-123',
    title: 'Bill Due Reminder',
    message: 'Your Electric Bill of ₱2,500 is due on June 15',
    type: 'bill_due' as const,
    isRead: false,
    createdAt: new Date(),
  },
  {
    id: 'notif-2',
    userId: 'demo-user-123',
    title: 'Savings Goal Progress',
    message: 'Emergency Fund is 64% complete',
    type: 'savings_progress' as const,
    isRead: true,
    createdAt: new Date(),
  },
];

export async function GET(request: NextRequest) {
  try {
    if (DEMO_MODE) {
      return NextResponse.json({ data: seedNotifications });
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

    const notifications = await prisma.notification.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ data: notifications });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch notifications' },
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
        id: `notif-demo-${Date.now()}`,
        isRead: false,
        createdAt: new Date(),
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
    const { title, message, type } = body;

    const notification = await prisma.notification.create({
      data: {
        title,
        message,
        type,
        userId: user.id,
      },
    });

    return NextResponse.json(notification, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create notification' },
      { status: 500 }
    );
  }
}


