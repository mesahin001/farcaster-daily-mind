import { NextRequest, NextResponse } from 'next/server';
import type { LeaderboardEntry } from '@/types/challenge';

// Mock leaderboard data (in production, fetch from database)
const mockLeaderboard: LeaderboardEntry[] = [
  {
    rank: 1,
    fid: 12345,
    username: 'cryptowizard',
    displayName: 'Crypto Wizard',
    pfpUrl: 'https://i.pravatar.cc/150?img=1',
    totalXP: 5420,
    currentStreak: 42,
    longestStreak: 42,
    totalChallengesCompleted: 45,
    tokensEarned: '2710'
  },
  {
    rank: 2,
    fid: 23456,
    username: 'blockchain_boss',
    displayName: 'Blockchain Boss',
    pfpUrl: 'https://i.pravatar.cc/150?img=2',
    totalXP: 4890,
    currentStreak: 28,
    longestStreak: 35,
    totalChallengesCompleted: 40,
    tokensEarned: '2445'
  },
  {
    rank: 3,
    fid: 34567,
    username: 'defi_queen',
    displayName: 'DeFi Queen',
    pfpUrl: 'https://i.pravatar.cc/150?img=3',
    totalXP: 4320,
    currentStreak: 21,
    longestStreak: 30,
    totalChallengesCompleted: 38,
    tokensEarned: '2160'
  },
  {
    rank: 4,
    fid: 45678,
    username: 'nft_collector',
    displayName: 'NFT Collector',
    pfpUrl: 'https://i.pravatar.cc/150?img=4',
    totalXP: 3850,
    currentStreak: 14,
    longestStreak: 25,
    totalChallengesCompleted: 32,
    tokensEarned: '1925'
  },
  {
    rank: 5,
    fid: 56789,
    username: 'base_builder',
    displayName: 'Base Builder',
    pfpUrl: 'https://i.pravatar.cc/150?img=5',
    totalXP: 3420,
    currentStreak: 18,
    longestStreak: 22,
    totalChallengesCompleted: 30,
    tokensEarned: '1710'
  },
  {
    rank: 6,
    fid: 67890,
    username: 'smart_contract_dev',
    displayName: 'Smart Contract Dev',
    pfpUrl: 'https://i.pravatar.cc/150?img=6',
    totalXP: 3120,
    currentStreak: 12,
    longestStreak: 20,
    totalChallengesCompleted: 28,
    tokensEarned: '1560'
  },
  {
    rank: 7,
    fid: 78901,
    username: 'token_trader',
    displayName: 'Token Trader',
    pfpUrl: 'https://i.pravatar.cc/150?img=7',
    totalXP: 2890,
    currentStreak: 15,
    longestStreak: 18,
    totalChallengesCompleted: 26,
    tokensEarned: '1445'
  },
  {
    rank: 8,
    fid: 89012,
    username: 'web3_warrior',
    displayName: 'Web3 Warrior',
    pfpUrl: 'https://i.pravatar.cc/150?img=8',
    totalXP: 2650,
    currentStreak: 9,
    longestStreak: 15,
    totalChallengesCompleted: 24,
    tokensEarned: '1325'
  },
  {
    rank: 9,
    fid: 90123,
    username: 'dao_member',
    displayName: 'DAO Member',
    pfpUrl: 'https://i.pravatar.cc/150?img=9',
    totalXP: 2420,
    currentStreak: 11,
    longestStreak: 14,
    totalChallengesCompleted: 22,
    tokensEarned: '1210'
  },
  {
    rank: 10,
    fid: 10234,
    username: 'yield_farmer',
    displayName: 'Yield Farmer',
    pfpUrl: 'https://i.pravatar.cc/150?img=10',
    totalXP: 2180,
    currentStreak: 7,
    longestStreak: 12,
    totalChallengesCompleted: 20,
    tokensEarned: '1090'
  }
];

export async function GET(request: NextRequest): Promise<NextResponse> {
  try {
    // In production, you would:
    // 1. Fetch from Supabase/database
    // 2. Calculate rankings based on XP
    // 3. Filter friends based on Farcaster connections
    // 4. Return paginated results

    const globalLeaderboard: LeaderboardEntry[] = mockLeaderboard;
    
    // Mock friends leaderboard (first 5 users)
    const friendsLeaderboard: LeaderboardEntry[] = mockLeaderboard.slice(0, 5).map((entry: LeaderboardEntry, index: number) => ({
      ...entry,
      rank: index + 1
    }));

    return NextResponse.json({
      success: true,
      global: globalLeaderboard,
      friends: friendsLeaderboard
    });
  } catch (error) {
    console.error('Error fetching leaderboard:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch leaderboard' },
      { status: 500 }
    );
  }
}
