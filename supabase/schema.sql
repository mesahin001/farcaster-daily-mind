-- Farcaster Daily Mind Database Schema
-- PostgreSQL / Supabase

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    farcaster_id TEXT UNIQUE NOT NULL,
    username TEXT NOT NULL,
    display_name TEXT,
    avatar_url TEXT,
    wallet_address TEXT,
    bio TEXT,
    xp INTEGER DEFAULT 0,
    level INTEGER DEFAULT 1,
    current_streak INTEGER DEFAULT 0,
    longest_streak INTEGER DEFAULT 0,
    total_challenges_completed INTEGER DEFAULT 0,
    correct_answers INTEGER DEFAULT 0,
    total_tokens_earned DECIMAL(20, 2) DEFAULT 0,
    referral_code TEXT UNIQUE,
    referred_by UUID REFERENCES users(id),
    referral_count INTEGER DEFAULT 0,
    last_active_date DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Challenges table
CREATE TABLE challenges (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    type TEXT NOT NULL CHECK (type IN ('quiz', 'logic', 'riddle', 'crypto', 'defi', 'nft', 'math')),
    category TEXT NOT NULL,
    difficulty TEXT NOT NULL CHECK (difficulty IN ('easy', 'medium', 'hard')),
    question TEXT NOT NULL,
    options JSONB NOT NULL,
    correct_answer TEXT NOT NULL,
    answer_hash TEXT NOT NULL,
    explanation TEXT,
    reward_xp INTEGER DEFAULT 50,
    reward_tokens DECIMAL(10, 2) DEFAULT 10,
    active_date DATE,
    times_attempted INTEGER DEFAULT 0,
    times_correct INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User progress table
CREATE TABLE user_progress (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    challenge_id UUID NOT NULL REFERENCES challenges(id) ON DELETE CASCADE,
    is_correct BOOLEAN NOT NULL,
    attempts INTEGER DEFAULT 1,
    answer_time_seconds INTEGER,
    xp_earned INTEGER NOT NULL,
    tokens_earned DECIMAL(10, 2) DEFAULT 0,
    streak_multiplier DECIMAL(3, 2) DEFAULT 1.0,
    completed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, challenge_id)
);

-- Rewards table
CREATE TABLE rewards (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    type TEXT NOT NULL CHECK (type IN ('token', 'nft', 'xp', 'referral')),
    amount DECIMAL(20, 2),
    description TEXT NOT NULL,
    token_contract_address TEXT,
    nft_contract_address TEXT,
    token_id TEXT,
    transaction_hash TEXT,
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'completed', 'failed')),
    metadata JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    processed_at TIMESTAMP WITH TIME ZONE
);

-- NFT badges table
CREATE TABLE nft_badges (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    badge_type TEXT NOT NULL CHECK (badge_type IN (
        'streak_7', 'streak_30', 'streak_100',
        'challenges_10', 'challenges_50', 'challenges_100',
        'perfect_week', 'early_adopter', 'referral_5', 'referral_10'
    )),
    name TEXT NOT NULL,
    description TEXT,
    image_url TEXT,
    token_id TEXT,
    contract_address TEXT,
    transaction_hash TEXT,
    minted_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, badge_type)
);

-- Achievements table
CREATE TABLE achievements (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    achievement_type TEXT NOT NULL,
    achievement_name TEXT NOT NULL,
    description TEXT,
    category TEXT NOT NULL,
    progress INTEGER DEFAULT 0,
    target INTEGER NOT NULL,
    is_unlocked BOOLEAN DEFAULT FALSE,
    unlocked_at TIMESTAMP WITH TIME ZONE,
    reward_xp INTEGER DEFAULT 0,
    reward_tokens DECIMAL(10, 2) DEFAULT 0,
    UNIQUE(user_id, achievement_type)
);

-- Referrals table
CREATE TABLE referrals (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    referrer_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    referred_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    referral_code TEXT NOT NULL,
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'active', 'rewarded')),
    bonus_xp INTEGER DEFAULT 50,
    bonus_tokens DECIMAL(10, 2) DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    activated_at TIMESTAMP WITH TIME ZONE,
    UNIQUE(referrer_id, referred_id)
);

-- Daily challenge assignments (for rotation)
CREATE TABLE daily_challenge_assignments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    challenge_id UUID NOT NULL REFERENCES challenges(id) ON DELETE CASCADE,
    assigned_date DATE UNIQUE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Leaderboard view (materialized for performance)
CREATE MATERIALIZED VIEW leaderboard AS
SELECT 
    u.id,
    u.farcaster_id,
    u.username,
    u.display_name,
    u.avatar_url,
    u.xp,
    u.level,
    u.current_streak,
    u.total_challenges_completed,
    u.total_tokens_earned,
    RANK() OVER (ORDER BY u.xp DESC) as rank
FROM users u
WHERE u.last_active_date >= CURRENT_DATE - INTERVAL '30 days'
ORDER BY u.xp DESC;

-- Indexes for performance
CREATE INDEX idx_users_farcaster_id ON users(farcaster_id);
CREATE INDEX idx_users_referral_code ON users(referral_code);
CREATE INDEX idx_users_xp ON users(xp DESC);
CREATE INDEX idx_users_current_streak ON users(current_streak DESC);
CREATE INDEX idx_challenges_active_date ON challenges(active_date);
CREATE INDEX idx_challenges_type ON challenges(type);
CREATE INDEX idx_challenges_difficulty ON challenges(difficulty);
CREATE INDEX idx_user_progress_user_id ON user_progress(user_id);
CREATE INDEX idx_user_progress_challenge_id ON user_progress(challenge_id);
CREATE INDEX idx_user_progress_completed_at ON user_progress(completed_at);
CREATE INDEX idx_rewards_user_id ON rewards(user_id);
CREATE INDEX idx_rewards_status ON rewards(status);
CREATE INDEX idx_nft_badges_user_id ON nft_badges(user_id);
CREATE INDEX idx_achievements_user_id ON achievements(user_id);
CREATE INDEX idx_referrals_referrer_id ON referrals(referrer_id);
CREATE INDEX idx_referrals_referred_id ON referrals(referred_id);

-- Refresh leaderboard index
CREATE INDEX ON leaderboard(rank);
CREATE INDEX ON leaderboard(xp DESC);

-- Functions

-- Update user's updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply trigger to users table
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Apply trigger to challenges table
CREATE TRIGGER update_challenges_updated_at BEFORE UPDATE ON challenges
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function to update user XP and level
CREATE OR REPLACE FUNCTION update_user_xp_and_level(
    p_user_id UUID,
    p_xp_gained INTEGER
)
RETURNS void AS $$
DECLARE
    v_new_xp INTEGER;
    v_new_level INTEGER;
BEGIN
    -- Update XP
    UPDATE users 
    SET xp = xp + p_xp_gained
    WHERE id = p_user_id
    RETURNING xp INTO v_new_xp;
    
    -- Calculate new level (100 XP per level)
    v_new_level := FLOOR(v_new_xp / 100) + 1;
    
    -- Update level
    UPDATE users 
    SET level = v_new_level
    WHERE id = p_user_id;
END;
$$ LANGUAGE plpgsql;

-- Function to refresh leaderboard (call this periodically)
CREATE OR REPLACE FUNCTION refresh_leaderboard()
RETURNS void AS $$
BEGIN
    REFRESH MATERIALIZED VIEW leaderboard;
END;
$$ LANGUAGE plpgsql;

-- Refresh leaderboard every hour (requires pg_cron extension)
-- SELECT cron.schedule('refresh-leaderboard', '0 * * * *', 'SELECT refresh_leaderboard();');

-- Row Level Security (RLS) Policies

-- Enable RLS
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE rewards ENABLE ROW LEVEL SECURITY;
ALTER TABLE nft_badges ENABLE ROW LEVEL SECURITY;
ALTER TABLE achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE referrals ENABLE ROW LEVEL SECURITY;

-- Users can read their own data
CREATE POLICY "Users can read own data" ON users
    FOR SELECT USING (auth.uid()::text = farcaster_id);

-- Users can update their own data
CREATE POLICY "Users can update own data" ON users
    FOR UPDATE USING (auth.uid()::text = farcaster_id);

-- Anyone can read public user data (for leaderboard)
CREATE POLICY "Public user data readable" ON users
    FOR SELECT USING (true);

-- Users can read their own progress
CREATE POLICY "Users can read own progress" ON user_progress
    FOR SELECT USING (
        user_id IN (SELECT id FROM users WHERE farcaster_id = auth.uid()::text)
    );

-- Service role can insert progress
CREATE POLICY "Service can insert progress" ON user_progress
    FOR INSERT WITH CHECK (true);

-- Similar policies for other tables...

-- Grant permissions
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT ALL ON ALL TABLES IN SCHEMA public TO anon, authenticated;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated;
GRANT ALL ON ALL FUNCTIONS IN SCHEMA public TO anon, authenticated;
