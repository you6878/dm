import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

// GET /api/sessions
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    const where: Record<string, unknown> = { isDeleted: false };
    if (userId) where.userId = parseInt(userId);

    const sessions = await prisma.trainer_sessions.findMany({
      where,
      orderBy: { sessionDate: 'desc' },
      include: { users: { select: { id: true, name: true, email: true } } },
    });

    return NextResponse.json(sessions);
  } catch (error) {
    console.error('Error fetching sessions:', error);
    return NextResponse.json(
      { error: 'Failed to fetch sessions' },
      { status: 500 },
    );
  }
}

// POST /api/sessions
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, sessionDate, sessionContent, photos, homework } = body;

    if (!userId || !sessionDate) {
      return NextResponse.json(
        { error: 'User ID and session date are required' },
        { status: 400 },
      );
    }

    const session = await prisma.trainer_sessions.create({
      data: {
        userId: parseInt(userId),
        sessionDate: new Date(sessionDate),
        sessionContent,
        photos: photos || [],
        homework,
        updatedAt: new Date(),
      },
      include: { users: { select: { id: true, name: true, email: true } } },
    });

    return NextResponse.json(session, { status: 201 });
  } catch (error) {
    console.error('Error creating session:', error);
    return NextResponse.json(
      { error: 'Failed to create session' },
      { status: 500 },
    );
  }
}

