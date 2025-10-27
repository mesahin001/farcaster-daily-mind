'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import type { Achievement } from '@/types/challenge';

interface AchievementSystemProps {
  achievements: Achievement[];
  totalXP: number;
  currentStreak: number;
  totalChallenges: number;
}

export function AchievementSystem({ 
  achievements, 
  totalXP, 
  currentStreak, 
  totalChallenges 
}: AchievementSystemProps) {
  const earnedCount: number = achievements.filter((a: Achievement) => a.earned).length;
  const totalCount: number = achievements.length;
  const completionPercentage: number = (earnedCount / totalCount) * 100;

  const categoryIcons: Record<string, string> = {
    streak: '🔥',
    challenges: '🎯',
    xp: '⭐',
    social: '👥',
    special: '💎'
  };

  const getCategoryAchievements = (category: string): Achievement[] => {
    return achievements.filter((a: Achievement) => a.category === category);
  };

  const renderAchievementCard = (achievement: Achievement): JSX.Element => {
    const progress: number = Math.min((achievement.progress / achievement.requirement) * 100, 100);
    
    return (
      <div
        key={achievement.id}
        className={`p-4 rounded-lg border-2 transition-all ${
          achievement.earned
            ? 'border-green-500 bg-green-50 dark:bg-green-950'
            : 'border-gray-200 dark:border-gray-800'
        }`}
      >
        <div className="flex items-start gap-3">
          <div className="text-3xl">
            {achievement.earned ? '✅' : categoryIcons[achievement.category] || '🏆'}
          </div>
          
          <div className="flex-1 space-y-2">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-bold">{achievement.name}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  {achievement.description}
                </div>
              </div>
              {achievement.earned && achievement.earnedDate && (
                <Badge variant="outline" className="ml-2">
                  {new Date(achievement.earnedDate).toLocaleDateString()}
                </Badge>
              )}
            </div>

            {!achievement.earned && (
              <div className="space-y-1">
                <div className="flex justify-between text-xs text-gray-600 dark:text-gray-400">
                  <span>Progress</span>
                  <span>{achievement.progress}/{achievement.requirement}</span>
                </div>
                <Progress value={progress} className="h-2" />
              </div>
            )}

            <div className="flex items-center gap-2 text-sm">
              <Badge variant="secondary" className="text-xs">
                {achievement.rewardXP} XP
              </Badge>
              {achievement.rewardTokens && (
                <Badge variant="secondary" className="text-xs">
                  {achievement.rewardTokens} $MIND
                </Badge>
              )}
              {achievement.nftBadge && (
                <Badge variant="secondary" className="text-xs">
                  🏆 NFT Badge
                </Badge>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <span>🏆</span>
          <span>Achievements</span>
        </CardTitle>
        <CardDescription>
          {earnedCount} of {totalCount} achievements unlocked ({completionPercentage.toFixed(0)}%)
        </CardDescription>
        <Progress value={completionPercentage} className="mt-2" />
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="all">All ({totalCount})</TabsTrigger>
            <TabsTrigger value="earned">Earned ({earnedCount})</TabsTrigger>
            <TabsTrigger value="locked">Locked ({totalCount - earnedCount})</TabsTrigger>
          </TabsList>
          
          <TabsContent value="all" className="mt-4">
            <ScrollArea className="h-[500px] pr-4">
              <div className="space-y-3">
                {Object.keys(categoryIcons).map((category: string) => {
                  const categoryAchievements: Achievement[] = getCategoryAchievements(category);
                  if (categoryAchievements.length === 0) return null;
                  
                  return (
                    <div key={category}>
                      <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
                        <span>{categoryIcons[category]}</span>
                        <span className="capitalize">{category}</span>
                      </h3>
                      <div className="space-y-2">
                        {categoryAchievements.map(renderAchievementCard)}
                      </div>
                    </div>
                  );
                })}
              </div>
            </ScrollArea>
          </TabsContent>
          
          <TabsContent value="earned" className="mt-4">
            <ScrollArea className="h-[500px] pr-4">
              <div className="space-y-2">
                {achievements.filter((a: Achievement) => a.earned).map(renderAchievementCard)}
              </div>
            </ScrollArea>
          </TabsContent>
          
          <TabsContent value="locked" className="mt-4">
            <ScrollArea className="h-[500px] pr-4">
              <div className="space-y-2">
                {achievements.filter((a: Achievement) => !a.earned).map(renderAchievementCard)}
              </div>
            </ScrollArea>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
