import { createClient } from '@supabase/supabase-js';
import type { Database } from '@/types/database';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
});

// Helper functions for database operations

export interface User {
  id: string;
  farcaster_id: string;
  username: string;
  display_name?: string;
  avatar_url?: string;
  wallet_address?: string;
  xp: number;
  level: number;
  current_streak: number;
  longest_streak: number;
  total_challenges_completed: number;
  total_tokens_earned: number;
  referral_code?: string;
  referral_count: number;
}

export interface Challenge {
  id: string;
  type: string;
  category: string;
  difficulty: string;
  question: string;
  options: string[];
  correct_answer: string;
  explanation?: string;
  reward_xp: number;
  reward_tokens: number;
}

export interface UserProgress {
  id: string;
  user_id: string;
  challenge_id: string;
  is_correct: boolean;
  attempts: number;
  xp_earned: number;
  tokens_earned: number;
  streak_multiplier: number;
  completed_at: string;
}

/**
 * Get or create user by Farcaster ID
 */
export async function getOrCreateUser(farcasterData: {
  fid: string;
  username: string;
  displayName?: string;
  pfpUrl?: string;
}) {
  const { data: existingUser, error: fetchError } = await supabase
    .from('users')
    .select('*')
    .eq('farcaster_id', farcasterData.fid)
    .single();

  if (existingUser) {
    return { data: existingUser, error: null };
  }

  // Generate referral code
  const referralCode = `${farcasterData.username.toUpperCase().slice(0, 8)}${Math.floor(Math.random() * 1000)}`;

  const { data: newUser, error: createError } = await supabase
    .from('users')
    .insert({
      farcaster_id: farcasterData.fid,
      username: farcasterData.username,
      display_name: farcasterData.displayName || farcasterData.username,
      avatar_url: farcasterData.pfpUrl,
      referral_code: referralCode,
    })
    .select()
    .single();

  return { data: newUser, error: createError };
}

/**
 * Get today's challenge
 */
export async function getTodaysChallenge() {
  const today = new Date().toISOString().split('T')[0];

  const { data, error } = await supabase
    .from('daily_challenge_assignments')
    .select(`
      challenge_id,
      challenges (*)
    `)
    .eq('assigned_date', today)
    .single();

  if (error) return { data: null, error };

  return { data: (data as any).challenges, error: null };
}

/**
 * Submit challenge answer
 */
export async function submitChallengeAnswer(
  userId: string,
  challengeId: string,
  isCorrect: boolean,
  xpEarned: number,
  tokensEarned: number,
  streakMultiplier: number
) {
  // Insert user progress
  const { data: progress, error: progressError } = await supabase
    .from('user_progress')
    .insert({
      user_id: userId,
      challenge_id: challengeId,
      is_correct: isCorrect,
      xp_earned: xpEarned,
      tokens_earned: tokensEarned,
      streak_multiplier: streakMultiplier,
    })
    .select()
    .single();

  if (progressError) return { data: null, error: progressError };

  // Update user stats
  if (isCorrect) {
    const { error: updateError } = await supabase.rpc('update_user_xp_and_level', {
      p_user_id: userId,
      p_xp_gained: xpEarned,
    });

    if (updateError) return { data: null, error: updateError };

    // Update streak and totals
    const { error: streakError } = await supabase
      .from('users')
      .update({
        total_challenges_completed: supabase.raw('total_challenges_completed + 1'),
        total_tokens_earned: supabase.raw(`total_tokens_earned + ${tokensEarned}`),
        last_active_date: new Date().toISOString().split('T')[0],
      })
      .eq('id', userId);

    if (streakError) return { data: null, error: streakError };
  }

  return { data: progress, error: null };
}

/**
 * Update user streak
 */
export async function updateUserStreak(userId: string) {
  const { data: user, error: fetchError } = await supabase
    .from('users')
    .select('last_active_date, current_streak, longest_streak')
    .eq('id', userId)
    .single();

  if (fetchError) return { error: fetchError };

  const today = new Date().toISOString().split('T')[0];
  const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

  let newStreak = user.current_streak;

  if (user.last_active_date === yesterday) {
    // Continue streak
    newStreak += 1;
  } else if (user.last_active_date !== today) {
    // Reset streak
    newStreak = 1;
  }

  const newLongest = Math.max(newStreak, user.longest_streak);

  const { error: updateError } = await supabase
    .from('users')
    .update({
      current_streak: newStreak,
      longest_streak: newLongest,
      last_active_date: today,
    })
    .eq('id', userId);

  return { error: updateError };
}

/**
 * Get user leaderboard ranking
 */
export async function getLeaderboard(limit: number = 10) {
  const { data, error } = await supabase
    .from('leaderboard')
    .select('*')
    .order('rank', { ascending: true })
    .limit(limit);

  return { data, error };
}

/**
 * Get user's friends leaderboard (requires Farcaster friend list)
 */
export async function getFriendsLeaderboard(farcasterIds: string[]) {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .in('farcaster_id', farcasterIds)
    .order('xp', { ascending: false })
    .limit(10);

  return { data, error };
}

/**
 * Get user achievements
 */
export async function getUserAchievements(userId: string) {
  const { data, error } = await supabase
    .from('achievements')
    .select('*')
    .eq('user_id', userId)
    .order('is_unlocked', { ascending: false });

  return { data, error };
}

/**
 * Get user NFT badges
 */
export async function getUserBadges(userId: string) {
  const { data, error } = await supabase
    .from('nft_badges')
    .select('*')
    .eq('user_id', userId)
    .order('minted_at', { ascending: false });

  return { data, error };
}

/**
 * Get referral stats
 */
export async function getReferralStats(userId: string) {
  const { data, error } = await supabase
    .from('referrals')
    .select('*')
    .eq('referrer_id', userId);

  return { data, error };
}

/**
 * Create referral
 */
export async function createReferral(referrerId: string, referredId: string, referralCode: string) {
  const { data, error } = await supabase
    .from('referrals')
    .insert({
      referrer_id: referrerId,
      referred_id: referredId,
      referral_code: referralCode,
    })
    .select()
    .single();

  if (!error) {
    // Update referrer's count
    await supabase
      .from('users')
      .update({ referral_count: supabase.raw('referral_count + 1') })
      .eq('id', referrerId);
  }

  return { data, error };
}
