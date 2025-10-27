export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          farcaster_id: string
          username: string
          display_name: string | null
          avatar_url: string | null
          wallet_address: string | null
          bio: string | null
          xp: number
          level: number
          current_streak: number
          longest_streak: number
          total_challenges_completed: number
          correct_answers: number
          total_tokens_earned: number
          referral_code: string | null
          referred_by: string | null
          referral_count: number
          last_active_date: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          farcaster_id: string
          username: string
          display_name?: string | null
          avatar_url?: string | null
          wallet_address?: string | null
          bio?: string | null
          xp?: number
          level?: number
          current_streak?: number
          longest_streak?: number
          total_challenges_completed?: number
          correct_answers?: number
          total_tokens_earned?: number
          referral_code?: string | null
          referred_by?: string | null
          referral_count?: number
          last_active_date?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          farcaster_id?: string
          username?: string
          display_name?: string | null
          avatar_url?: string | null
          wallet_address?: string | null
          bio?: string | null
          xp?: number
          level?: number
          current_streak?: number
          longest_streak?: number
          total_challenges_completed?: number
          correct_answers?: number
          total_tokens_earned?: number
          referral_code?: string | null
          referred_by?: string | null
          referral_count?: number
          last_active_date?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      challenges: {
        Row: {
          id: string
          type: string
          category: string
          difficulty: string
          question: string
          options: Json
          correct_answer: string
          answer_hash: string
          explanation: string | null
          reward_xp: number
          reward_tokens: number
          active_date: string | null
          times_attempted: number
          times_correct: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          type: string
          category: string
          difficulty: string
          question: string
          options: Json
          correct_answer: string
          answer_hash: string
          explanation?: string | null
          reward_xp?: number
          reward_tokens?: number
          active_date?: string | null
          times_attempted?: number
          times_correct?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          type?: string
          category?: string
          difficulty?: string
          question?: string
          options?: Json
          correct_answer?: string
          answer_hash?: string
          explanation?: string | null
          reward_xp?: number
          reward_tokens?: number
          active_date?: string | null
          times_attempted?: number
          times_correct?: number
          created_at?: string
          updated_at?: string
        }
      }
      user_progress: {
        Row: {
          id: string
          user_id: string
          challenge_id: string
          is_correct: boolean
          attempts: number
          answer_time_seconds: number | null
          xp_earned: number
          tokens_earned: number
          streak_multiplier: number
          completed_at: string
        }
        Insert: {
          id?: string
          user_id: string
          challenge_id: string
          is_correct: boolean
          attempts?: number
          answer_time_seconds?: number | null
          xp_earned: number
          tokens_earned?: number
          streak_multiplier?: number
          completed_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          challenge_id?: string
          is_correct?: boolean
          attempts?: number
          answer_time_seconds?: number | null
          xp_earned?: number
          tokens_earned?: number
          streak_multiplier?: number
          completed_at?: string
        }
      }
      rewards: {
        Row: {
          id: string
          user_id: string
          type: string
          amount: number | null
          description: string
          token_contract_address: string | null
          nft_contract_address: string | null
          token_id: string | null
          transaction_hash: string | null
          status: string
          metadata: Json | null
          created_at: string
          processed_at: string | null
        }
        Insert: {
          id?: string
          user_id: string
          type: string
          amount?: number | null
          description: string
          token_contract_address?: string | null
          nft_contract_address?: string | null
          token_id?: string | null
          transaction_hash?: string | null
          status?: string
          metadata?: Json | null
          created_at?: string
          processed_at?: string | null
        }
        Update: {
          id?: string
          user_id?: string
          type?: string
          amount?: number | null
          description?: string
          token_contract_address?: string | null
          nft_contract_address?: string | null
          token_id?: string | null
          transaction_hash?: string | null
          status?: string
          metadata?: Json | null
          created_at?: string
          processed_at?: string | null
        }
      }
      nft_badges: {
        Row: {
          id: string
          user_id: string
          badge_type: string
          name: string
          description: string | null
          image_url: string | null
          token_id: string | null
          contract_address: string | null
          transaction_hash: string | null
          minted_at: string
        }
        Insert: {
          id?: string
          user_id: string
          badge_type: string
          name: string
          description?: string | null
          image_url?: string | null
          token_id?: string | null
          contract_address?: string | null
          transaction_hash?: string | null
          minted_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          badge_type?: string
          name?: string
          description?: string | null
          image_url?: string | null
          token_id?: string | null
          contract_address?: string | null
          transaction_hash?: string | null
          minted_at?: string
        }
      }
      achievements: {
        Row: {
          id: string
          user_id: string
          achievement_type: string
          achievement_name: string
          description: string | null
          category: string
          progress: number
          target: number
          is_unlocked: boolean
          unlocked_at: string | null
          reward_xp: number
          reward_tokens: number
        }
        Insert: {
          id?: string
          user_id: string
          achievement_type: string
          achievement_name: string
          description?: string | null
          category: string
          progress?: number
          target: number
          is_unlocked?: boolean
          unlocked_at?: string | null
          reward_xp?: number
          reward_tokens?: number
        }
        Update: {
          id?: string
          user_id?: string
          achievement_type?: string
          achievement_name?: string
          description?: string | null
          category?: string
          progress?: number
          target?: number
          is_unlocked?: boolean
          unlocked_at?: string | null
          reward_xp?: number
          reward_tokens?: number
        }
      }
      referrals: {
        Row: {
          id: string
          referrer_id: string
          referred_id: string
          referral_code: string
          status: string
          bonus_xp: number
          bonus_tokens: number
          created_at: string
          activated_at: string | null
        }
        Insert: {
          id?: string
          referrer_id: string
          referred_id: string
          referral_code: string
          status?: string
          bonus_xp?: number
          bonus_tokens?: number
          created_at?: string
          activated_at?: string | null
        }
        Update: {
          id?: string
          referrer_id?: string
          referred_id?: string
          referral_code?: string
          status?: string
          bonus_xp?: number
          bonus_tokens?: number
          created_at?: string
          activated_at?: string | null
        }
      }
      daily_challenge_assignments: {
        Row: {
          id: string
          challenge_id: string
          assigned_date: string
          created_at: string
        }
        Insert: {
          id?: string
          challenge_id: string
          assigned_date: string
          created_at?: string
        }
        Update: {
          id?: string
          challenge_id?: string
          assigned_date?: string
          created_at?: string
        }
      }
    }
    Views: {
      leaderboard: {
        Row: {
          id: string
          farcaster_id: string
          username: string
          display_name: string | null
          avatar_url: string | null
          xp: number
          level: number
          current_streak: number
          total_challenges_completed: number
          total_tokens_earned: number
          rank: number
        }
      }
    }
    Functions: {
      update_user_xp_and_level: {
        Args: {
          p_user_id: string
          p_xp_gained: number
        }
        Returns: void
      }
      refresh_leaderboard: {
        Args: Record<PropertyKey, never>
        Returns: void
      }
    }
    Enums: {
      [_ in never]: never
    }
  }
}
