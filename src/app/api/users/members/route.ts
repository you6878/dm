import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

// GET /api/users/members - 회원(고객) 목록
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const trainerId = searchParams.get('trainerId');

    const where: Record<string, unknown> = {
      role: 'MEMBER',
      isDeleted: false,
    };

    if (trainerId) {
      where.trainerId = parseInt(trainerId);
    }

    const members = await prisma.users.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        email: true,
        name: true,
        phone: true,
        isActive: true,
        trainerId: true,
        users: { select: { id: true, name: true } },
        createdAt: true,
      },
    });

    return NextResponse.json(members);
  } catch (error) {
    console.error('Error fetching members:', error);
    return NextResponse.json(
      { error: 'Failed to fetch members' },
      { status: 500 },
    );
  }
}

