import { NextResponse } from 'next/server';
import { getTodayChallenge } from '@/lib/challenges';
import type { Challenge } from '@/types/challenge';

export async function GET(): Promise<NextResponse> {
  try {
    const todayChallenge: Challenge = getTodayChallenge();
    
    // Remove correct answer info for security
    const sanitizedChallenge = {
      ...todayChallenge,
      correctAnswer: undefined,
      answerHash: undefined
    };

    return NextResponse.json({
      success: true,
      challenge: sanitizedChallenge
    });
  } catch (error) {
    console.error('Error fetching challenge:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch challenge' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request): Promise<NextResponse> {
  try {
    const { answerIndex, fid } = await request.json() as { answerIndex: number; fid: number };
    
    if (typeof answerIndex !== 'number' || typeof fid !== 'number') {
      return NextResponse.json(
        { success: false, error: 'Invalid input' },
        { status: 400 }
      );
    }

    const todayChallenge: Challenge = getTodayChallenge();
    const isCorrect: boolean = answerIndex === todayChallenge.correctAnswer;

    // In production, this would update the database
    // For now, we'll return the result
    const result = {
      correct: isCorrect,
      xpEarned: isCorrect ? todayChallenge.rewardXP : 0,
      tokensEarned: isCorrect ? todayChallenge.rewardTokens : '0',
      explanation: todayChallenge.explanation,
      correctAnswer: todayChallenge.correctAnswer
    };

    return NextResponse.json({
      success: true,
      result
    });
  } catch (error) {
    console.error('Error verifying answer:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to verify answer' },
      { status: 500 }
    );
  }
}
