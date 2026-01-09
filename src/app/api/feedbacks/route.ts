import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

// GET /api/feedbacks
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    const sessionId = searchParams.get('sessionId');

    const where: Record<string, unknown> = { isDeleted: false };
    if (userId) where.userId = parseInt(userId);
    if (sessionId) where.sessionId = parseInt(sessionId);

    const feedbacks = await prisma.member_feedbacks.findMany({
      where,
      orderBy: { feedbackDate: 'desc' },
      include: {
        users: { select: { id: true, name: true, email: true } },
        trainer_sessions: { select: { id: true, sessionDate: true } },
      },
    });

    return NextResponse.json(feedbacks);
  } catch (error) {
    console.error('Error fetching feedbacks:', error);
    return NextResponse.json(
      { error: 'Failed to fetch feedbacks' },
      { status: 500 },
    );
  }
}

// POST /api/feedbacks
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      userId,
      sessionId,
      feedbackDate,
      homeworkScore,
      homeworkReason,
      bodyImprovementScore,
      bodyImprovementReason,
      otherExercises,
      photos,
    } = body;

    if (!userId || !feedbackDate) {
      return NextResponse.json(
        { error: 'User ID and feedback date are required' },
        { status: 400 },
      );
    }

    const feedback = await prisma.member_feedbacks.create({
      data: {
        userId: parseInt(userId),
        sessionId: sessionId ? parseInt(sessionId) : null,
        feedbackDate: new Date(feedbackDate),
        homeworkScore,
        homeworkReason,
        bodyImprovementScore,
        bodyImprovementReason,
        otherExercises,
        photos: photos || [],
        updatedAt: new Date(),
      },
      include: {
        users: { select: { id: true, name: true, email: true } },
        trainer_sessions: { select: { id: true, sessionDate: true } },
      },
    });

    return NextResponse.json(feedback, { status: 201 });
  } catch (error) {
    console.error('Error creating feedback:', error);
    return NextResponse.json(
      { error: 'Failed to create feedback' },
      { status: 500 },
    );
  }
}

