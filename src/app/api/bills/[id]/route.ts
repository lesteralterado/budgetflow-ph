import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { auth } from '@clerk/nextjs/server';
import { seedData } from '@/lib/seed-data';

const DEMO_MODE = process.env.NEXT_PUBLIC_DEMO_MODE === 'true';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    if (DEMO_MODE) {
      const item = seedData.bills.find(e => e.id === params.id);
      if (!item) return NextResponse.json({ error: 'Bill not found' }, { status: 404 });
      return NextResponse.json(item);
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

    const bill = await prisma.recurringBill.findFirst({
      where: { id: params.id, userId: user.id },
    });

    if (!bill) {
      return NextResponse.json({ error: 'Bill not found' }, { status: 404 });
    }

    return NextResponse.json(bill);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch bill' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    if (DEMO_MODE) {
      const body = await request.json();
      const item = seedData.bills.find(e => e.id === params.id);
      if (!item) return NextResponse.json({ error: 'Bill not found' }, { status: 404 });
      return NextResponse.json({ ...item, ...body, updatedAt: new Date() });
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

    const body = await request.json();
    const bill = await prisma.recurringBill.updateMany({
      where: { id: params.id, userId: user.id },
      data: body,
    });

    if (bill.count === 0) {
      return NextResponse.json({ error: 'Bill not found' }, { status: 404 });
    }

    const updated = await prisma.recurringBill.findUnique({
      where: { id: params.id },
    });

    return NextResponse.json(updated);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to update bill' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    if (DEMO_MODE) {
      return NextResponse.json({ success: true });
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

    const deleted = await prisma.recurringBill.deleteMany({
      where: { id: params.id, userId: user.id },
    });

    if (deleted.count === 0) {
      return NextResponse.json({ error: 'Bill not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to delete bill' },
      { status: 500 }
    );
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    if (DEMO_MODE) {
      const item = seedData.bills.find(e => e.id === params.id);
      if (!item) return NextResponse.json({ error: 'Bill not found' }, { status: 404 });
      return NextResponse.json({ ...item, status: 'Paid', updatedAt: new Date() });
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

    const bill = await prisma.recurringBill.updateMany({
      where: { id: params.id, userId: user.id },
      data: { status: 'Paid' },
    });

    if (bill.count === 0) {
      return NextResponse.json({ error: 'Bill not found' }, { status: 404 });
    }

    const updated = await prisma.recurringBill.findUnique({
      where: { id: params.id },
    });

    return NextResponse.json(updated);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to mark bill as paid' },
      { status: 500 }
    );
  }
}