import type { Challenge, RewardMultiplier } from '@/types/challenge';

// Calculate XP multiplier based on various factors
export function calculateXPMultiplier(
  currentStreak: number,
  difficulty: string,
  isFirstAttempt: boolean,
  isPerfectWeek: boolean
): number {
  let multiplier: number = 1.0;

  // Streak bonus (caps at 2x)
  if (currentStreak >= 7) multiplier += 0.2;
  if (currentStreak >= 14) multiplier += 0.2;
  if (currentStreak >= 30) multiplier += 0.3;
  if (currentStreak >= 100) multiplier += 0.3;
  multiplier = Math.min(multiplier, 2.0); // Cap at 2x

  // Difficulty bonus
  const difficultyBonus: Record<string, number> = {
    easy: 0,
    medium: 0.25,
    hard: 0.5
  };
  multiplier += difficultyBonus[difficulty] || 0;

  // First attempt bonus
  if (isFirstAttempt) multiplier += 0.1;

  // Perfect week bonus (7 days in a row)
  if (isPerfectWeek) multiplier += 0.5;

  return Math.round(multiplier * 100) / 100; // Round to 2 decimals
}

// Calculate token rewards based on XP earned
export function calculateTokenReward(
  baseXP: number,
  multiplier: number,
  currentStreak: number
): string {
  const xpEarned: number = Math.floor(baseXP * multiplier);
  
  // Base conversion: 1 XP = 0.5 $MIND tokens
  let tokens: number = xpEarned * 0.5;

  // Streak bonus tokens
  if (currentStreak >= 7) tokens += 10;
  if (currentStreak >= 14) tokens += 20;
  if (currentStreak >= 30) tokens += 50;
  if (currentStreak >= 100) tokens += 100;

  return Math.floor(tokens).toString();
}

// Calculate combo bonus (multiple correct answers in a row)
export function calculateComboBonus(consecutiveCorrect: number): number {
  if (consecutiveCorrect < 2) return 0;
  
  // Exponential bonus: 2^(n-1) * 5
  const bonus: number = Math.pow(2, consecutiveCorrect - 1) * 5;
  return Math.min(bonus, 100); // Cap at 100 XP
}

// Calculate referral bonus
export function calculateReferralBonus(referralCount: number): number {
  const baseBonus: number = 50; // XP per referral
  const milestoneBonus: number = Math.floor(referralCount / 5) * 100; // Bonus every 5 referrals
  return (referralCount * baseBonus) + milestoneBonus;
}

// Get reward multiplier details for display
export function getRewardMultiplierDetails(
  currentStreak: number,
  difficulty: string,
  isFirstAttempt: boolean,
  isPerfectWeek: boolean
): RewardMultiplier {
  const multiplier: number = calculateXPMultiplier(
    currentStreak,
    difficulty,
    isFirstAttempt,
    isPerfectWeek
  );

  const bonuses: string[] = [];
  
  if (currentStreak >= 7) bonuses.push(`${currentStreak}-day streak`);
  if (difficulty === 'hard') bonuses.push('Hard difficulty');
  if (difficulty === 'medium') bonuses.push('Medium difficulty');
  if (isFirstAttempt) bonuses.push('First attempt');
  if (isPerfectWeek) bonuses.push('Perfect week');

  return {
    total: multiplier,
    bonuses,
    streakBonus: currentStreak >= 7,
    difficultyBonus: difficulty !== 'easy',
    firstAttemptBonus: isFirstAttempt,
    perfectWeekBonus: isPerfectWeek
  };
}

// Calculate level from total XP
export function calculateLevel(totalXP: number): number {
  // Level formula: Level = floor(sqrt(XP / 50))
  return Math.floor(Math.sqrt(totalXP / 50)) + 1;
}

// Calculate XP needed for next level
export function getXPForNextLevel(currentLevel: number): number {
  // XP needed = 50 * (level + 1)^2
  return 50 * Math.pow(currentLevel + 1, 2);
}

// Get daily login bonus
export function getDailyLoginBonus(consecutiveDays: number): number {
  const baseBonus: number = 5;
  const streakMultiplier: number = Math.min(Math.floor(consecutiveDays / 7), 5); // Max 5x
  return baseBonus * (1 + streakMultiplier);
}

// Check if user earned a special milestone reward
export interface MilestoneReward {
  type: 'xp' | 'tokens' | 'nft';
  amount: number;
  message: string;
}

export function checkMilestoneRewards(
  totalChallenges: number,
  currentStreak: number,
  totalXP: number
): MilestoneReward[] {
  const rewards: MilestoneReward[] = [];

  // Challenge milestones
  const challengeMilestones: number[] = [10, 25, 50, 100, 250, 500, 1000];
  if (challengeMilestones.includes(totalChallenges)) {
    rewards.push({
      type: 'tokens',
      amount: totalChallenges,
      message: `🎉 ${totalChallenges} challenges completed!`
    });
  }

  // Streak milestones
  const streakMilestones: number[] = [7, 14, 30, 50, 100, 365];
  if (streakMilestones.includes(currentStreak)) {
    rewards.push({
      type: 'nft',
      amount: 1,
      message: `🔥 ${currentStreak}-day streak achievement!`
    });
  }

  // XP milestones
  const xpMilestones: number[] = [1000, 5000, 10000, 25000, 50000, 100000];
  if (xpMilestones.includes(totalXP)) {
    rewards.push({
      type: 'xp',
      amount: Math.floor(totalXP * 0.1), // 10% bonus
      message: `⭐ ${totalXP.toLocaleString()} XP milestone!`
    });
  }

  return rewards;
}
