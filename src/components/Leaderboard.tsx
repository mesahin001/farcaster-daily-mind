'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import type { LeaderboardEntry } from '@/types/challenge';

interface LeaderboardProps {
  currentUserFid: number;
}

export function Leaderboard({ currentUserFid }: LeaderboardProps) {
  const [globalLeaderboard, setGlobalLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [friendsLeaderboard, setFriendsLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchLeaderboards = async (): Promise<void> => {
      try {
        const response = await fetch('/api/leaderboard');
        const data = await response.json() as { success: boolean; global: LeaderboardEntry[]; friends: LeaderboardEntry[] };
        
        if (data.success) {
          setGlobalLeaderboard(data.global);
          setFriendsLeaderboard(data.friends);
        }
      } catch (error) {
        console.error('Error fetching leaderboards:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchLeaderboards();
  }, []);

  const renderLeaderboard = (entries: LeaderboardEntry[], type: string): JSX.Element => {
    if (isLoading) {
      return (
        <div className="text-center py-8">
          <div className="text-2xl mb-2">⏳</div>
          <p className="text-gray-600 dark:text-gray-400">Loading leaderboard...</p>
        </div>
      );
    }

    if (entries.length === 0) {
      return (
        <div className="text-center py-8">
          <div className="text-4xl mb-2">🏆</div>
          <p className="text-gray-600 dark:text-gray-400">
            {type === 'friends' ? 'No friends data yet' : 'Be the first to compete!'}
          </p>
        </div>
      );
    }

    return (
      <ScrollArea className="h-[400px] pr-4">
        <div className="space-y-2">
          {entries.map((entry: LeaderboardEntry, index: number) => {
            const isCurrentUser: boolean = entry.fid === currentUserFid;
            const getRankIcon = (rank: number): string => {
              if (rank === 1) return '🥇';
              if (rank === 2) return '🥈';
              if (rank === 3) return '🥉';
              return `#${rank}`;
            };

            return (
              <div
                key={entry.fid}
                className={`flex items-center gap-4 p-4 rounded-lg border-2 transition-all ${
                  isCurrentUser
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-950'
                    : 'border-gray-200 dark:border-gray-800'
                }`}
              >
                <div className="text-2xl font-bold w-12 text-center">
                  {getRankIcon(entry.rank)}
                </div>
                
                <div className="flex items-center gap-3 flex-1">
                  {entry.pfpUrl && (
                    <img 
                      src={entry.pfpUrl} 
                      alt={entry.username} 
                      className="w-10 h-10 rounded-full"
                    />
                  )}
                  <div className="flex-1">
                    <div className="font-bold flex items-center gap-2">
                      {entry.displayName || entry.username}
                      {isCurrentUser && (
                        <Badge variant="outline" className="text-xs">You</Badge>
                      )}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      {entry.currentStreak} day streak 🔥
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="font-bold text-lg">{entry.totalXP.toLocaleString()}</div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">XP</div>
                </div>

                <div className="text-right">
                  <div className="font-bold text-lg text-purple-600">
                    {entry.tokensEarned}
                  </div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">$MIND</div>
                </div>
              </div>
            );
          })}
        </div>
      </ScrollArea>
    );
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <span>🏆</span>
          <span>Leaderboard</span>
        </CardTitle>
        <CardDescription>
          Compete with the community and climb the ranks!
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="global" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="global">🌍 Global</TabsTrigger>
            <TabsTrigger value="friends">👥 Friends</TabsTrigger>
          </TabsList>
          
          <TabsContent value="global" className="mt-4">
            {renderLeaderboard(globalLeaderboard, 'global')}
          </TabsContent>
          
          <TabsContent value="friends" className="mt-4">
            {renderLeaderboard(friendsLeaderboard, 'friends')}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
