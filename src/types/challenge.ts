export type ChallengeType = 'quiz' | 'logic' | 'riddle' | 'crypto' | 'defi' | 'nft' | 'math';
export type Difficulty = 'easy' | 'medium' | 'hard';

export interface Challenge {
  id: string;
  type: ChallengeType;
  difficulty: Difficulty;
  question: string;
  options: string[];
  correctAnswer: number;
  answerHash: string;
  rewardXP: number;
  rewardTokens: string;
  explanation: string;
  category: string;
}

export interface UserProgress {
  fid: number;
  username: string;
  totalXP: number;
  currentStreak: number;
  longestStreak: number;
  totalChallengesCompleted: number;
  lastCompletedDate: string | null;
  badges: Badge[];
  achievements?: Achievement[];
  referralsCount?: number;
  referralBonus?: number;
  consecutiveCorrect?: number;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  image: string;
  requirement: string;
  earned: boolean;
  earnedDate?: string;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  category: 'streak' | 'challenges' | 'xp' | 'social' | 'special';
  requirement: number;
  progress: number;
  earned: boolean;
  earnedDate?: string;
  rewardXP: number;
  rewardTokens?: string;
  nftBadge?: boolean;
}

export interface ChallengeResult {
  correct: boolean;
  xpEarned: number;
  tokensEarned: string;
  newStreak: number;
  badgeUnlocked?: Badge;
  explanation: string;
  multiplier?: number;
  comboBonus?: number;
}

export interface LeaderboardEntry {
  rank: number;
  fid: number;
  username: string;
  displayName: string;
  pfpUrl: string;
  totalXP: number;
  currentStreak: number;
  longestStreak: number;
  totalChallengesCompleted: number;
  tokensEarned: string;
}

export interface RewardMultiplier {
  total: number;
  bonuses: string[];
  streakBonus: boolean;
  difficultyBonus: boolean;
  firstAttemptBonus: boolean;
  perfectWeekBonus: boolean;
}
