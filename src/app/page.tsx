'use client';

import { useEffect, useState } from 'react';
import { sdk } from '@farcaster/miniapp-sdk';
import type { Challenge, ChallengeResult, UserProgress } from '@/types/challenge';
import { ChallengeCard } from '@/components/ChallengeCard';
import { StreakTracker } from '@/components/StreakTracker';
import { XPBar } from '@/components/XPBar';
import { BadgeGallery } from '@/components/BadgeGallery';
import { RewardAnimation } from '@/components/RewardAnimation';
import { Countdown } from '@/components/Countdown';
import { Leaderboard } from '@/components/Leaderboard';
import { ReferralSystem } from '@/components/ReferralSystem';
import { AchievementSystem } from '@/components/AchievementSystem';
import { getDefaultAchievements, updateAchievementProgress } from '@/lib/achievements';
import { calculateXPMultiplier, calculateTokenReward } from '@/lib/rewards';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { WalletDefault } from '@coinbase/onchainkit/wallet';
import { Avatar, Name } from '@coinbase/onchainkit/identity';

interface FarcasterUser {
  fid: number;
  username?: string;
  displayName?: string;
  pfpUrl?: string;
}

export default function Home() {
  const [user, setUser] = useState<FarcasterUser | null>(null);
  const [challenge, setChallenge] = useState<Challenge | null>(null);
  const [userProgress, setUserProgress] = useState<UserProgress>({
    fid: 0,
    username: '',
    totalXP: 0,
    currentStreak: 0,
    longestStreak: 0,
    totalChallengesCompleted: 0,
    lastCompletedDate: null,
    badges: [
      {
        id: '1',
        name: '7-Day Warrior',
        description: 'Complete 7 days in a row',
        image: '',
        requirement: '7 day streak',
        earned: false
      },
      {
        id: '2',
        name: '30-Day Master',
        description: 'Complete 30 days in a row',
        image: '',
        requirement: '30 day streak',
        earned: false
      },
      {
        id: '3',
        name: '100-Day Champion',
        description: 'Complete 100 days in a row',
        image: '',
        requirement: '100 day streak',
        earned: false
      }
    ],
    achievements: getDefaultAchievements(),
    referralsCount: 0,
    referralBonus: 0,
    consecutiveCorrect: 0
  });
  const [hasCompletedToday, setHasCompletedToday] = useState<boolean>(false);
  const [showReward, setShowReward] = useState<boolean>(false);
  const [rewardData, setRewardData] = useState<{ xp: number; tokens: string }>({ xp: 0, tokens: '0' });
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const initialize = async (): Promise<void> => {
      try {
        // Initialize Farcaster SDK
        await sdk.actions.ready();
        
        // Get user context
        const context = await sdk.context;
        if (context?.user) {
          setUser({
            fid: context.user.fid,
            username: context.user.username,
            displayName: context.user.displayName,
            pfpUrl: context.user.pfpUrl
          });
        }

        // Load user progress from localStorage
        const savedProgress = localStorage.getItem('userProgress');
        if (savedProgress) {
          const progress: UserProgress = JSON.parse(savedProgress);
          // Ensure achievements exist
          if (!progress.achievements) {
            progress.achievements = getDefaultAchievements();
          }
          // Update achievement progress
          progress.achievements = updateAchievementProgress(progress.achievements, progress);
          setUserProgress(progress);
          
          // Check if user completed today's challenge
          const today: string = new Date().toDateString();
          if (progress.lastCompletedDate === today) {
            setHasCompletedToday(true);
          }
        }

        // Fetch today's challenge
        const response = await fetch('/api/challenge');
        const data = await response.json() as { success: boolean; challenge: Challenge };
        if (data.success) {
          setChallenge(data.challenge);
        }
      } catch (error) {
        console.error('Initialization error:', error);
      } finally {
        setIsLoading(false);
      }
    };

    initialize();
  }, []);

  const handleAnswer = async (answerIndex: number): Promise<ChallengeResult> => {
    if (!user || !challenge) {
      throw new Error('User or challenge not loaded');
    }

    const response = await fetch('/api/challenge', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ answerIndex, fid: user.fid })
    });

    const data = await response.json() as { success: boolean; result: ChallengeResult };
    
    if (data.success && data.result.correct) {
      const today: string = new Date().toDateString();
      const isConsecutiveDay: boolean = userProgress.lastCompletedDate === new Date(Date.now() - 86400000).toDateString();
      const newStreak: number = isConsecutiveDay ? userProgress.currentStreak + 1 : 1;
      
      // Calculate enhanced rewards
      const multiplier: number = calculateXPMultiplier(
        newStreak,
        challenge.difficulty,
        true,
        newStreak % 7 === 0
      );
      const enhancedXP: number = Math.floor(challenge.rewardXP * multiplier);
      const enhancedTokens: string = calculateTokenReward(challenge.rewardXP, multiplier, newStreak);
      
      const newProgress: UserProgress = {
        ...userProgress,
        totalXP: userProgress.totalXP + enhancedXP,
        currentStreak: newStreak,
        longestStreak: Math.max(userProgress.longestStreak, newStreak),
        totalChallengesCompleted: userProgress.totalChallengesCompleted + 1,
        lastCompletedDate: today,
        consecutiveCorrect: (userProgress.consecutiveCorrect || 0) + 1
      };

      // Check for badge unlocks
      const newBadges = [...newProgress.badges];
      if (newProgress.currentStreak >= 7 && !newBadges[0].earned) {
        newBadges[0] = { ...newBadges[0], earned: true, earnedDate: today };
      }
      if (newProgress.currentStreak >= 30 && !newBadges[1].earned) {
        newBadges[1] = { ...newBadges[1], earned: true, earnedDate: today };
      }
      if (newProgress.currentStreak >= 100 && !newBadges[2].earned) {
        newBadges[2] = { ...newBadges[2], earned: true, earnedDate: today };
      }
      newProgress.badges = newBadges;

      // Update achievements
      if (newProgress.achievements) {
        newProgress.achievements = updateAchievementProgress(newProgress.achievements, newProgress);
      }

      setUserProgress(newProgress);
      localStorage.setItem('userProgress', JSON.stringify(newProgress));
      setHasCompletedToday(true);
      
      // Show reward animation with enhanced rewards
      setRewardData({ xp: enhancedXP, tokens: enhancedTokens });
      setShowReward(true);
    }

    return data.result;
  };

  const handleShare = async (): Promise<void> => {
    try {
      await sdk.actions.composeCast({
        text: `🧠 I just completed today's Daily Mind challenge! ${userProgress.currentStreak} day streak 🔥\n\nJoin me: https://dailymind.xyz`,
        embeds: [],
      });
    } catch (error) {
      console.error('Error sharing cast:', error);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
        <div className="text-center">
          <div className="text-4xl mb-4">🧠</div>
          <div className="text-xl font-bold">Loading Farcaster Daily Mind...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 p-4 md:p-8 pt-16">
      <RewardAnimation show={showReward} xp={rewardData.xp} tokens={rewardData.tokens} />
      
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold mb-2 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            🧠 Farcaster Daily Mind
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Solve daily challenges. Earn XP, tokens & NFT badges.
          </p>
        </div>

        {/* User Info & Wallet */}
        <div className="flex justify-between items-center">
          <Card className="flex-1 mr-4">
            <CardContent className="pt-6">
              {user ? (
                <div className="flex items-center gap-3">
                  {user.pfpUrl && (
                    <img 
                      src={user.pfpUrl} 
                      alt={user.displayName || user.username || 'User'} 
                      className="w-12 h-12 rounded-full"
                    />
                  )}
                  <div>
                    <div className="font-bold">{user.displayName || user.username}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">FID: {user.fid}</div>
                  </div>
                </div>
              ) : (
                <div className="text-center text-gray-600 dark:text-gray-400">
                  Loading user...
                </div>
              )}
            </CardContent>
          </Card>
          <WalletDefault />
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <XPBar currentXP={userProgress.totalXP} totalChallenges={userProgress.totalChallengesCompleted} />
          <StreakTracker currentStreak={userProgress.currentStreak} longestStreak={userProgress.longestStreak} />
        </div>

        {/* Main Challenge or Countdown */}
        {!hasCompletedToday && challenge ? (
          <ChallengeCard
            challenge={challenge}
            onAnswer={handleAnswer}
            disabled={hasCompletedToday}
          />
        ) : (
          <Card className="w-full max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle className="text-center text-2xl">✅ Challenge Complete!</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-center text-gray-600 dark:text-gray-400">
                You've completed today's challenge. Come back tomorrow for more!
              </p>
              <Countdown />
              <Button onClick={handleShare} className="w-full" variant="outline">
                📢 Share on Farcaster
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Badge Gallery */}
        <BadgeGallery badges={userProgress.badges} />

        {/* Leaderboard and Social Features */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Leaderboard currentUserFid={user?.fid || 0} />
          <ReferralSystem 
            userFid={user?.fid || 0} 
            referralsCount={userProgress.referralsCount || 0}
            referralBonus={userProgress.referralBonus || 0}
          />
        </div>

        {/* Achievements */}
        {userProgress.achievements && (
          <AchievementSystem 
            achievements={userProgress.achievements}
            totalXP={userProgress.totalXP}
            currentStreak={userProgress.currentStreak}
            totalChallenges={userProgress.totalChallengesCompleted}
          />
        )}

        {/* Footer */}
        <div className="text-center text-sm text-gray-600 dark:text-gray-400 mt-8">
          <p>Built with OnchainKit SDK on Base by Modu ✨</p>
        </div>
      </div>
    </div>
  );
}
