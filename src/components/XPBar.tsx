'use client';

import { Card, CardContent } from '@/components/ui/card';

interface XPBarProps {
  currentXP: number;
  totalChallenges: number;
}

export function XPBar({ currentXP, totalChallenges }: XPBarProps) {
  const level: number = Math.floor(currentXP / 100);
  const xpInCurrentLevel: number = currentXP % 100;
  const xpForNextLevel: number = 100;

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold">Level {level}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                {totalChallenges} challenges completed
              </div>
            </div>
            <div className="text-right">
              <div className="text-lg font-medium">{currentXP} XP</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                {xpInCurrentLevel}/{xpForNextLevel} to next level
              </div>
            </div>
          </div>
          
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
            <div
              className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full transition-all duration-500"
              style={{ width: `${(xpInCurrentLevel / xpForNextLevel) * 100}%` }}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
