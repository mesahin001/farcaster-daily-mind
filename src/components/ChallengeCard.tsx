'use client';

import { useState } from 'react';
import type { Challenge, ChallengeResult } from '@/types/challenge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface ChallengeCardProps {
  challenge: Challenge;
  onAnswer: (answerIndex: number) => Promise<ChallengeResult>;
  disabled: boolean;
}

export function ChallengeCard({ challenge, onAnswer, disabled }: ChallengeCardProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [result, setResult] = useState<ChallengeResult | null>(null);

  const handleSubmit = async (): Promise<void> => {
    if (selectedAnswer === null) return;
    
    setIsSubmitting(true);
    try {
      const challengeResult: ChallengeResult = await onAnswer(selectedAnswer);
      setResult(challengeResult);
    } catch (error) {
      console.error('Error submitting answer:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const getDifficultyColor = (difficulty: string): string => {
    const colors: Record<string, string> = {
      easy: 'bg-green-500',
      medium: 'bg-yellow-500',
      hard: 'bg-red-500'
    };
    return colors[difficulty] || 'bg-gray-500';
  };

  const getTypeIcon = (type: string): string => {
    const icons: Record<string, string> = {
      quiz: '📚',
      logic: '🧩',
      riddle: '🎭',
      crypto: '⛓️'
    };
    return icons[type] || '❓';
  };

  if (result) {
    return (
      <Card className="w-full max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className={result.correct ? 'text-green-600' : 'text-red-600'}>
            {result.correct ? '🎉 Correct!' : '❌ Not Quite'}
          </CardTitle>
          <CardDescription>
            {result.correct 
              ? `You earned ${result.xpEarned} XP and ${result.tokensEarned} $MIND tokens!`
              : 'Better luck tomorrow!'}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="p-4 bg-blue-50 dark:bg-blue-950 rounded-lg">
            <p className="font-medium mb-2">Explanation:</p>
            <p className="text-sm">{result.explanation}</p>
          </div>
          {result.badgeUnlocked && (
            <div className="p-4 bg-purple-50 dark:bg-purple-950 rounded-lg text-center">
              <p className="font-bold text-lg mb-2">🏆 Badge Unlocked!</p>
              <p className="text-sm">{result.badgeUnlocked.name}</p>
            </div>
          )}
          <p className="text-center text-sm text-gray-600 dark:text-gray-400">
            Come back tomorrow for a new challenge!
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <span className="text-2xl">{getTypeIcon(challenge.type)}</span>
            <Badge variant="outline" className="capitalize">
              {challenge.type}
            </Badge>
          </div>
          <Badge className={`${getDifficultyColor(challenge.difficulty)} text-white`}>
            {challenge.difficulty}
          </Badge>
        </div>
        <CardTitle className="text-xl">{challenge.question}</CardTitle>
        <CardDescription>
          Reward: {challenge.rewardXP} XP + {challenge.rewardTokens} $MIND
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          {challenge.options.map((option: string, index: number) => (
            <button
              key={index}
              onClick={() => setSelectedAnswer(index)}
              disabled={disabled}
              className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                selectedAnswer === index
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-950'
                  : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
              } ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                  selectedAnswer === index
                    ? 'border-blue-500 bg-blue-500'
                    : 'border-gray-300 dark:border-gray-600'
                }`}>
                  {selectedAnswer === index && (
                    <div className="w-3 h-3 bg-white rounded-full" />
                  )}
                </div>
                <span className="font-medium">{option}</span>
              </div>
            </button>
          ))}
        </div>
        <Button
          onClick={handleSubmit}
          disabled={selectedAnswer === null || isSubmitting || disabled}
          className="w-full"
        >
          {isSubmitting ? 'Submitting...' : 'Submit Answer'}
        </Button>
      </CardContent>
    </Card>
  );
}
