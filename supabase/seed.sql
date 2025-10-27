-- Seed data for Farcaster Daily Mind
-- Sample challenges and test data

-- Insert sample challenges
INSERT INTO challenges (type, category, difficulty, question, options, correct_answer, answer_hash, explanation, reward_xp, reward_tokens) VALUES

-- Crypto Quiz - Easy
('quiz', 'Blockchain', 'easy', 'What does "GM" mean in crypto culture?', 
 '["Good Morning", "Get Money", "Great Move", "Gas Management"]'::jsonb, 
 'Good Morning', 
 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
 'GM (Good Morning) is a friendly greeting commonly used in crypto communities to foster positivity and connection.',
 50, 10),

('quiz', 'Blockchain', 'easy', 'What is the native cryptocurrency of the Ethereum blockchain?',
 '["Bitcoin", "Ether", "Solana", "Cardano"]'::jsonb,
 'Ether',
 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3',
 'Ether (ETH) is the native cryptocurrency of the Ethereum blockchain.',
 50, 10),

-- Crypto Quiz - Medium
('quiz', 'DeFi', 'medium', 'What does TVL stand for in DeFi?',
 '["Total Value Locked", "Time Value Loss", "Trading Volume Limit", "Token Velocity Level"]'::jsonb,
 'Total Value Locked',
 'b94d27b9934d3e08a52e52d7da7dabfac484efe37a5380ee9088f7ace2efcde9',
 'TVL (Total Value Locked) represents the total value of crypto assets deposited in a DeFi protocol.',
 75, 15),

('quiz', 'DeFi', 'medium', 'What is impermanent loss in liquidity pools?',
 '["Permanent loss of funds", "Temporary loss compared to holding", "Transaction fees", "Slippage penalty"]'::jsonb,
 'Temporary loss compared to holding',
 'c2c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b123',
 'Impermanent loss occurs when the price of assets in a liquidity pool changes compared to when you deposited them.',
 75, 15),

-- Crypto Quiz - Hard
('quiz', 'NFT', 'hard', 'What ERC standard is used for NFTs on Ethereum?',
 '["ERC-20", "ERC-721", "ERC-1155", "ERC-777"]'::jsonb,
 'ERC-721',
 'd4735e3a265e16eee03f59718b9b5d03019c07d8b6c51f90da3a666eec13ab35',
 'ERC-721 is the standard for non-fungible tokens (NFTs) on Ethereum.',
 100, 20),

-- Logic Puzzles - Easy
('logic', 'Puzzle', 'easy', 'If you have 3 apples and take away 2, how many do you have?',
 '["1", "2", "3", "5"]'::jsonb,
 '2',
 '6b86b273ff34fce19d6b804eff5a3f5747ada4eaa22f1d49c01e52ddb7875b4b',
 'You took away 2 apples, so you have 2 apples.',
 50, 10),

-- Logic Puzzles - Medium
('logic', 'Puzzle', 'medium', 'A farmer has 17 sheep, and all but 9 die. How many are left?',
 '["8", "9", "0", "17"]'::jsonb,
 '9',
 'e29c9c180c6279b0b02abd6a1801c7c04082cf486ec027aa13515e4f3884bb6b',
 '"All but 9" means 9 sheep survive.',
 75, 15),

-- Riddles - Easy
('riddle', 'Brain Teaser', 'easy', 'I speak without a mouth and hear without ears. I have no body, but come alive with wind. What am I?',
 '["Echo", "Shadow", "Cloud", "Spirit"]'::jsonb,
 'Echo',
 'b3a8e0e1f9ab1bfe3a36f231f676f78bb30a519d2b21e6c530c0eee8ebb4a5d0',
 'An echo speaks (repeats sounds) and hears (responds to sounds) without physical form.',
 50, 10),

-- Math Puzzles - Medium
('math', 'Calculation', 'medium', 'If 2^x = 256, what is x?',
 '["6", "7", "8", "9"]'::jsonb,
 '8',
 'ca978112ca1bbdcafac231b39a23dc4da786eff8147c4e72b9807785afee48bb',
 '2^8 = 256 because 2×2×2×2×2×2×2×2 = 256',
 75, 15),

-- DeFi - Hard
('defi', 'Yield Farming', 'hard', 'What is the primary risk of yield farming?',
 '["High gas fees", "Smart contract vulnerabilities", "Market volatility", "All of the above"]'::jsonb,
 'All of the above',
 'fcde2b2edba56bf408601fb721fe9b5c338d10ee429ea04fae5511b68fbf8fb9',
 'Yield farming carries multiple risks including high gas fees, smart contract bugs, and market volatility.',
 100, 20),

-- Crypto Culture - Easy
('crypto', 'Culture', 'easy', 'What does WAGMI stand for?',
 '["We Are Gonna Make It", "Wait And Get More Info", "Wallet And Gas Management Interface", "Weekly Analysis Given Monday Immediately"]'::jsonb,
 'We Are Gonna Make It',
 'b1946ac92492d2347c6235b4d2611184d53c5b8b98e8a9b0e69f1b4e5c8c5e3f',
 'WAGMI (We Are Gonna Make It) is a positive mantra in crypto communities expressing optimism.',
 50, 10),

-- NFT - Medium
('nft', 'History', 'medium', 'Which was the first major NFT collection on Ethereum?',
 '["Bored Apes", "CryptoPunks", "Azuki", "Doodles"]'::jsonb,
 'CryptoPunks',
 'c3ab8ff13720e8ad9047dd39466b3c8974e592c2fa383d4a3960714caef0c4f2',
 'CryptoPunks, launched in 2017, was one of the first NFT projects on Ethereum.',
 75, 15),

-- Blockchain - Hard
('quiz', 'Consensus', 'hard', 'What consensus mechanism does Ethereum use after The Merge?',
 '["Proof of Work", "Proof of Stake", "Proof of Authority", "Delegated Proof of Stake"]'::jsonb,
 'Proof of Stake',
 '8f434346648f6b96df89dda901c5176b10a6d83961dd3c1ac88b59b2dc327aa4',
 'Ethereum transitioned from Proof of Work to Proof of Stake in September 2022 (The Merge).',
 100, 20),

-- Logic - Hard
('logic', 'Advanced', 'hard', 'You have 12 coins. One is fake and weighs slightly less. Using a balance scale only 3 times, how many weighings do you need at minimum?',
 '["1", "2", "3", "4"]'::jsonb,
 '3',
 'c81e728d9d4c2f636f067f89cc14862c4e8b1f6bb7b4f1f62e90e2a6c45d9c0a',
 'The optimal solution requires exactly 3 weighings using a divide-and-conquer strategy.',
 100, 20),

-- Math - Hard
('math', 'Probability', 'hard', 'If you flip a fair coin 10 times and get 10 heads, what is the probability of getting heads on the 11th flip?',
 '["0%", "25%", "50%", "90%"]'::jsonb,
 '50%',
 '1679091c5a880faf6fb5e6087eb1b2dc0d4e5fc8e1c2e3e2c44aeb5e6f34c8a9',
 'Each coin flip is independent, so the probability is always 50% regardless of previous results.',
 100, 20),

-- Crypto - Medium
('crypto', 'Technology', 'medium', 'What is a gas fee on Ethereum?',
 '["Storage cost", "Transaction cost", "Mining reward", "Staking penalty"]'::jsonb,
 'Transaction cost',
 'e7f6c011776e8db7cd330b54174fd76f7d0216b612387a5ffcfb81e6f0919683',
 'Gas fees are the transaction costs paid to validators for processing transactions on Ethereum.',
 75, 15);

-- Assign challenges to dates (next 30 days)
DO $$
DECLARE
    challenge_record RECORD;
    day_offset INTEGER := 0;
BEGIN
    FOR challenge_record IN 
        SELECT id FROM challenges ORDER BY RANDOM() LIMIT 30
    LOOP
        INSERT INTO daily_challenge_assignments (challenge_id, assigned_date)
        VALUES (challenge_record.id, CURRENT_DATE + day_offset);
        day_offset := day_offset + 1;
    END LOOP;
END $$;

-- Create test users
INSERT INTO users (farcaster_id, username, display_name, avatar_url, xp, level, current_streak, longest_streak, total_challenges_completed, referral_code)
VALUES 
    ('123', 'cryptowiz', 'Crypto Wiz', 'https://i.imgur.com/abc123.png', 1250, 13, 15, 20, 25, 'CRYPTOWIZ'),
    ('456', 'defiking', 'DeFi King', 'https://i.imgur.com/def456.png', 980, 10, 10, 12, 20, 'DEFIKING'),
    ('789', 'nftqueen', 'NFT Queen', 'https://i.imgur.com/ghi789.png', 1450, 15, 18, 18, 30, 'NFTQUEEN'),
    ('101', 'blockchainn00b', 'Blockchain Noob', 'https://i.imgur.com/jkl101.png', 350, 4, 5, 7, 7, 'NOOB'),
    ('202', 'ethmaxi', 'ETH Maxi', 'https://i.imgur.com/mno202.png', 2100, 21, 25, 30, 42, 'ETHMAXI'),
    ('303', 'basebuildooor', 'Base Buildooor', 'https://i.imgur.com/pqr303.png', 1680, 17, 12, 15, 34, 'BASEBUILD'),
    ('404', 'gasguzzler', 'Gas Guzzler', 'https://i.imgur.com/stu404.png', 520, 6, 3, 8, 10, 'GASGUZZLER'),
    ('505', 'stakingpro', 'Staking Pro', 'https://i.imgur.com/vwx505.png', 1890, 19, 22, 22, 38, 'STAKINGPRO'),
    ('606', 'memequeen', 'Meme Queen', 'https://i.imgur.com/yz606.png', 750, 8, 8, 10, 15, 'MEMEQUEEN'),
    ('707', 'smartcontractdev', 'Smart Contract Dev', 'https://i.imgur.com/ab707.png', 2450, 25, 30, 35, 49, 'SMARTDEV');

-- Refresh leaderboard
SELECT refresh_leaderboard();

-- Insert some sample achievements
INSERT INTO achievements (user_id, achievement_type, achievement_name, description, category, progress, target, is_unlocked, reward_xp, reward_tokens)
SELECT 
    id,
    'streak_7',
    '7-Day Warrior',
    'Complete challenges for 7 days in a row',
    'streak',
    current_streak,
    7,
    current_streak >= 7,
    100,
    25
FROM users;

COMMIT;
