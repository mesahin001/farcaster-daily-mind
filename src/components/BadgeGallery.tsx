'use client';

import type { Badge } from '@/types/challenge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface BadgeGalleryProps {
  badges: Badge[];
}

export function BadgeGallery({ badges }: BadgeGalleryProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">🏆 Badge Collection</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-3 gap-4">
          {badges.map((badge: Badge) => (
            <div
              key={badge.id}
              className={`relative aspect-square rounded-lg border-2 ${
                badge.earned
                  ? 'border-yellow-500 bg-yellow-50 dark:bg-yellow-950'
                  : 'border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 opacity-50'
              } p-2 flex flex-col items-center justify-center text-center transition-all hover:scale-105`}
            >
              <div className="text-4xl mb-2">
                {badge.earned ? '🏆' : '🔒'}
              </div>
              <div className="text-xs font-medium">{badge.name}</div>
              {badge.earned && badge.earnedDate && (
                <div className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                  {new Date(badge.earnedDate).toLocaleDateString()}
                </div>
              )}
              {!badge.earned && (
                <div className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                  {badge.requirement}
                </div>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
