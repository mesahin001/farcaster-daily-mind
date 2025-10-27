'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface StreakTrackerProps {
  currentStreak: number;
  longestStreak: number;
}

export function StreakTracker({ currentStreak, longestStreak }: StreakTrackerProps) {
  const getStreakEmoji = (streak: number): string => {
    if (streak >= 100) return '🔥🔥🔥';
    if (streak >= 30) return '🔥🔥';
    if (streak >= 7) return '🔥';
    return '✨';
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          {getStreakEmoji(currentStreak)} Streak Tracker
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex justify-between items-center">
          <div className="text-center flex-1">
            <div className="text-3xl font-bold text-orange-500">{currentStreak}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Current Streak</div>
          </div>
          <div className="w-px h-12 bg-gray-300 dark:bg-gray-700" />
          <div className="text-center flex-1">
            <div className="text-3xl font-bold text-purple-500">{longestStreak}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Longest Streak</div>
          </div>
        </div>
        
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span>Next Milestone</span>
            <span className="font-medium">
              {currentStreak < 7 ? '7 days 🔥' : currentStreak < 30 ? '30 days 🔥🔥' : '100 days 🔥🔥🔥'}
            </span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-orange-500 to-red-500 h-2 rounded-full transition-all"
              style={{
                width: `${
                  currentStreak < 7
                    ? (currentStreak / 7) * 100
                    : currentStreak < 30
                    ? ((currentStreak - 7) / 23) * 100
                    : ((currentStreak - 30) / 70) * 100
                }%`
              }}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
