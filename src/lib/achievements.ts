import type { Achievement, UserProgress } from '@/types/challenge';

// Initialize default achievements
export function getDefaultAchievements(): Achievement[] {
  return [
    // Streak Achievements
    {
      id: 'streak_3',
      name: 'Getting Started',
      description: 'Complete 3 days in a row',
      category: 'streak',
      requirement: 3,
      progress: 0,
      earned: false,
      rewardXP: 25,
      rewardTokens: '10'
    },
    {
      id: 'streak_7',
      name: 'Week Warrior',
      description: 'Complete 7 days in a row',
      category: 'streak',
      requirement: 7,
      progress: 0,
      earned: false,
      rewardXP: 50,
      rewardTokens: '25',
      nftBadge: true
    },
    {
      id: 'streak_14',
      name: 'Fortnight Champion',
      description: 'Complete 14 days in a row',
      category: 'streak',
      requirement: 14,
      progress: 0,
      earned: false,
      rewardXP: 100,
      rewardTokens: '50',
      nftBadge: true
    },
    {
      id: 'streak_30',
      name: 'Monthly Master',
      description: 'Complete 30 days in a row',
      category: 'streak',
      requirement: 30,
      progress: 0,
      earned: false,
      rewardXP: 250,
      rewardTokens: '100',
      nftBadge: true
    },
    {
      id: 'streak_100',
      name: 'Century Legend',
      description: 'Complete 100 days in a row',
      category: 'streak',
      requirement: 100,
      progress: 0,
      earned: false,
      rewardXP: 1000,
      rewardTokens: '500',
      nftBadge: true
    },
    
    // Challenge Achievements
    {
      id: 'challenges_10',
      name: 'Puzzle Novice',
      description: 'Complete 10 challenges',
      category: 'challenges',
      requirement: 10,
      progress: 0,
      earned: false,
      rewardXP: 50,
      rewardTokens: '20'
    },
    {
      id: 'challenges_25',
      name: 'Brain Trainer',
      description: 'Complete 25 challenges',
      category: 'challenges',
      requirement: 25,
      progress: 0,
      earned: false,
      rewardXP: 100,
      rewardTokens: '50'
    },
    {
      id: 'challenges_50',
      name: 'Mind Master',
      description: 'Complete 50 challenges',
      category: 'challenges',
      requirement: 50,
      progress: 0,
      earned: false,
      rewardXP: 250,
      rewardTokens: '100',
      nftBadge: true
    },
    {
      id: 'challenges_100',
      name: 'Puzzle Genius',
      description: 'Complete 100 challenges',
      category: 'challenges',
      requirement: 100,
      progress: 0,
      earned: false,
      rewardXP: 500,
      rewardTokens: '250',
      nftBadge: true
    },
    
    // XP Achievements
    {
      id: 'xp_500',
      name: 'Rising Star',
      description: 'Earn 500 total XP',
      category: 'xp',
      requirement: 500,
      progress: 0,
      earned: false,
      rewardXP: 50,
      rewardTokens: '25'
    },
    {
      id: 'xp_1000',
      name: 'XP Collector',
      description: 'Earn 1,000 total XP',
      category: 'xp',
      requirement: 1000,
      progress: 0,
      earned: false,
      rewardXP: 100,
      rewardTokens: '50'
    },
    {
      id: 'xp_5000',
      name: 'Experience Master',
      description: 'Earn 5,000 total XP',
      category: 'xp',
      requirement: 5000,
      progress: 0,
      earned: false,
      rewardXP: 500,
      rewardTokens: '250',
      nftBadge: true
    },
    {
      id: 'xp_10000',
      name: 'Legendary Mind',
      description: 'Earn 10,000 total XP',
      category: 'xp',
      requirement: 10000,
      progress: 0,
      earned: false,
      rewardXP: 1000,
      rewardTokens: '500',
      nftBadge: true
    },
    
    // Social Achievements
    {
      id: 'referral_1',
      name: 'Friend Maker',
      description: 'Invite 1 friend',
      category: 'social',
      requirement: 1,
      progress: 0,
      earned: false,
      rewardXP: 25,
      rewardTokens: '10'
    },
    {
      id: 'referral_5',
      name: 'Community Builder',
      description: 'Invite 5 friends',
      category: 'social',
      requirement: 5,
      progress: 0,
      earned: false,
      rewardXP: 100,
      rewardTokens: '50'
    },
    {
      id: 'referral_10',
      name: 'Influencer',
      description: 'Invite 10 friends',
      category: 'social',
      requirement: 10,
      progress: 0,
      earned: false,
      rewardXP: 250,
      rewardTokens: '100',
      nftBadge: true
    },
    
    // Special Achievements
    {
      id: 'perfect_week',
      name: 'Perfect Week',
      description: 'Complete all 7 challenges in one week',
      category: 'special',
      requirement: 7,
      progress: 0,
      earned: false,
      rewardXP: 100,
      rewardTokens: '50',
      nftBadge: true
    },
    {
      id: 'early_bird',
      name: 'Early Bird',
      description: 'Complete a challenge before 8 AM',
      category: 'special',
      requirement: 1,
      progress: 0,
      earned: false,
      rewardXP: 50,
      rewardTokens: '25'
    },
    {
      id: 'night_owl',
      name: 'Night Owl',
      description: 'Complete a challenge after 10 PM',
      category: 'special',
      requirement: 1,
      progress: 0,
      earned: false,
      rewardXP: 50,
      rewardTokens: '25'
    },
    {
      id: 'first_try',
      name: 'First Try Hero',
      description: 'Get 10 challenges correct on first attempt',
      category: 'special',
      requirement: 10,
      progress: 0,
      earned: false,
      rewardXP: 200,
      rewardTokens: '100'
    }
  ];
}

// Update achievement progress based on user stats
export function updateAchievementProgress(
  achievements: Achievement[],
  userProgress: UserProgress
): Achievement[] {
  const today: string = new Date().toDateString();
  
  return achievements.map((achievement: Achievement) => {
    let progress: number = achievement.progress;
    let earned: boolean = achievement.earned;
    let earnedDate: string | undefined = achievement.earnedDate;

    // Update progress based on achievement type
    switch (achievement.category) {
      case 'streak':
        progress = userProgress.currentStreak;
        break;
      case 'challenges':
        progress = userProgress.totalChallengesCompleted;
        break;
      case 'xp':
        progress = userProgress.totalXP;
        break;
      case 'social':
        progress = userProgress.referralsCount || 0;
        break;
      // Special achievements need custom logic in the component
    }

    // Check if achievement is earned
    if (!earned && progress >= achievement.requirement) {
      earned = true;
      earnedDate = today;
    }

    return {
      ...achievement,
      progress,
      earned,
      earnedDate
    };
  });
}

// Get newly earned achievements
export function getNewlyEarnedAchievements(
  oldAchievements: Achievement[],
  newAchievements: Achievement[]
): Achievement[] {
  return newAchievements.filter((newAch: Achievement, index: number) => {
    const oldAch: Achievement = oldAchievements[index];
    return newAch.earned && !oldAch.earned;
  });
}
