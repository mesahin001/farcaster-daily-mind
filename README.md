# 🧠 Farcaster Daily Mind

**Solve daily puzzles. Earn tokens & NFTs. Build your streak.**

A gamified daily challenge app for Farcaster users on Base network. Complete mental challenges every day to earn XP, $MIND tokens (ERC-20), and unlock achievement NFT badges (ERC-721).

[![Built with Next.js](https://img.shields.io/badge/Next.js-15-black)](https://nextjs.org/)
[![Built on Base](https://img.shields.io/badge/Base-Testnet-blue)](https://base.org/)
[![Farcaster MiniApp](https://img.shields.io/badge/Farcaster-MiniApp-purple)](https://farcaster.xyz/)

---

## 🎮 Features

### 🎯 Daily Challenges
- **30 unique challenges** across 7 categories:
  - 🧩 Crypto quizzes (Bitcoin, Ethereum, DeFi)
  - 🧠 Logic puzzles
  - 🎲 Math problems
  - 💡 Riddles
  - 🪙 NFT trivia
  - ⚡ DeFi concepts
  - 🌐 Blockchain fundamentals
- **3 difficulty levels**: Easy, Medium, Hard
- **Daily rotation** - new challenge every 24 hours
- **Time limits** and instant feedback

### 📈 Progression System
- **XP & Levels**: Earn experience points to level up (100 XP per level)
- **Streak tracking**: Build daily login streaks for bonus rewards
- **Leaderboard**: Compete globally or with Farcaster friends
- **Achievement system**: 20+ achievements across 5 categories

### 🎁 Rewards Engine
- **$MIND Tokens (ERC-20)**: Earn tokens for correct answers
- **Streak multipliers**: Up to 2x XP for long streaks
  - 7+ days: +20% bonus
  - 14+ days: +40% bonus
  - 30+ days: +70% bonus
  - 100+ days: +100% bonus (2x cap)
- **Difficulty bonuses**:
  - Medium: +25% XP
  - Hard: +50% XP
- **NFT Badges (ERC-721)**: Unlock soulbound badges for milestones:
  - 7-Day Warrior 🔥
  - 30-Day Master ⭐
  - 100-Day Champion 👑
  - Challenge milestones (10, 50, 100+)
  - Social achievements (referrals)

### 👥 Social Features
- **Referral system**: Invite friends and earn bonuses
  - 50 XP per friend invited
  - 5 friends: 100 $MIND bonus
  - 10 friends: Exclusive NFT badge
- **Leaderboard**: Global & friends-only views
- **Farcaster integration**: Share achievements as casts
- **Friend challenges**: Compare streaks and XP

### 🔐 Authentication
- **Farcaster Quick Auth**: Login with Warpcast
- **Base wallet support**: OnchainKit integration
- **Profile display**: Show avatar, username, FID

---

## 🏗️ Tech Stack

### Frontend
- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS + shadcn/ui components
- **Auth**: Farcaster Quick Auth SDK
- **Web3**: wagmi + viem + OnchainKit
- **State**: LocalStorage (demo) → Supabase (production)

### Backend
- **Database**: Supabase (PostgreSQL)
- **Smart Contracts**: Solidity + OpenZeppelin
- **Deployment**: Hardhat
- **Network**: Base Testnet (Sepolia)

### Infrastructure
- **Frontend Hosting**: Vercel
- **Database**: Supabase Cloud
- **Blockchain**: Base L2 (Ethereum)
- **Storage**: Supabase + IPFS (for NFT metadata)

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- pnpm (or npm/yarn)
- Git
- Wallet with Base Testnet ETH ([get from faucet](https://www.coinbase.com/faucets/base-ethereum-sepolia-faucet))

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/farcaster-daily-mind.git
cd farcaster-daily-mind

# Install dependencies
pnpm install

# Copy environment variables
cp .env.example .env

# Run development server
pnpm dev
```

Visit `http://localhost:3000` to see the app.

---

## 📦 Project Structure

```
farcaster-daily-mind/
├── contracts/                    # Smart contracts
│   ├── DailyMindToken.sol       # ERC-20 reward token
│   └── MindBadge.sol            # ERC-721 NFT badges
├── scripts/                      # Deployment scripts
│   └── deploy.js                # Contract deployment
├── supabase/                     # Database
│   ├── schema.sql               # Database schema
│   └── seed.sql                 # Sample data
├── src/
│   ├── app/                     # Next.js app router
│   │   ├── page.tsx            # Main app page
│   │   ├── layout.tsx          # Root layout
│   │   ├── providers.tsx       # Web3 providers
│   │   └── api/                # API routes
│   ├── components/              # React components
│   │   ├── ChallengeCard.tsx   # Daily challenge UI
│   │   ├── Leaderboard.tsx     # Rankings
│   │   ├── AchievementSystem.tsx
│   │   ├── ReferralSystem.tsx
│   │   ├── BadgeGallery.tsx
│   │   ├── StreakTracker.tsx
│   │   └── XPBar.tsx
│   ├── lib/                     # Utilities
│   │   ├── challenges.ts       # Challenge data
│   │   ├── contracts.ts        # Contract ABIs
│   │   ├── rewards.ts          # Reward calculations
│   │   ├── achievements.ts     # Achievement logic
│   │   └── supabase.ts         # Database client
│   └── types/                   # TypeScript types
├── hardhat.config.js            # Hardhat configuration
├── .env.example                 # Environment template
├── PRODUCTION_DEPLOYMENT.md     # Deployment guide
└── README.md                    # This file
```

---

## 🔐 Environment Variables

Create a `.env` file with these variables:

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key

# Smart Contracts (Base Testnet)
NEXT_PUBLIC_TOKEN_CONTRACT_ADDRESS=0x...
NEXT_PUBLIC_BADGE_CONTRACT_ADDRESS=0x...
NEXT_PUBLIC_CHAIN_ID=84532

# Base Network
NEXT_PUBLIC_BASE_RPC_URL=https://sepolia.base.org

# OnchainKit (from Coinbase)
NEXT_PUBLIC_ONCHAINKIT_API_KEY=your-coinbase-api-key

# Farcaster
NEXT_PUBLIC_FARCASTER_APP_NAME=Farcaster Daily Mind
NEXT_PUBLIC_FARCASTER_APP_URL=https://your-app.vercel.app

# For deployment only (NEVER commit to git)
PRIVATE_KEY=your-wallet-private-key
BASESCAN_API_KEY=your-basescan-api-key
```

⚠️ **IMPORTANT**: Never commit `.env` to git! It's already in `.gitignore`.

---

## 🚀 Production Deployment

**Complete step-by-step guide**: See [PRODUCTION_DEPLOYMENT.md](./PRODUCTION_DEPLOYMENT.md)

### Quick Overview:

1. **Setup Supabase**
   ```bash
   # Run in Supabase SQL Editor
   supabase/schema.sql
   supabase/seed.sql
   ```

2. **Deploy Smart Contracts**
   ```bash
   npx hardhat compile
   npx hardhat run scripts/deploy.js --network baseTestnet
   npx hardhat verify --network baseTestnet <ADDRESS> "<OWNER>"
   ```

3. **Deploy to Vercel**
   ```bash
   git push origin main
   # Configure env vars in Vercel dashboard
   # Deploy automatically
   ```

4. **Configure Farcaster MiniApp**
   - Update manifest at `public/.well-known/farcaster.json`
   - Add app icons (icon.png, splash.png)
   - Submit to Farcaster directory

---

## 🧪 Testing

### Local Development
```bash
pnpm dev
```
Open `http://localhost:3000`

### Smart Contract Tests
```bash
npx hardhat test
```

### Type Checking
```bash
pnpm type-check
```

### Build Production
```bash
pnpm build
```

---

## 📊 Smart Contracts

### DailyMindToken (ERC-20)
- **Symbol**: MIND
- **Decimals**: 18
- **Max Supply**: 1 billion tokens
- **Features**:
  - Mintable by authorized addresses
  - Burnable
  - Reward distribution tracking
  - Batch minting support

**Contract**: [View on Basescan](https://sepolia.basescan.org/)

### MindBadge (ERC-721)
- **Symbol**: MBADGE
- **Features**:
  - Soulbound (non-transferable)
  - 10 badge types
  - On-chain metadata
  - One badge per type per user

**Contract**: [View on Basescan](https://sepolia.basescan.org/)

---

## 🗄️ Database Schema

### Main Tables
- **users**: User profiles and stats
- **challenges**: Challenge questions and metadata
- **user_progress**: User answers and completions
- **rewards**: Token and NFT distribution log
- **nft_badges**: Minted badge records
- **achievements**: Achievement progress
- **referrals**: Referral tracking
- **daily_challenge_assignments**: Daily rotations

### Views
- **leaderboard**: Materialized view for rankings

Full schema: [supabase/schema.sql](./supabase/schema.sql)

---

## 🎨 UI Components

Built with **shadcn/ui**:
- Card, Button, Input, Label
- Progress, Badge, Avatar
- Tabs, Dialog, Sheet
- Accordion, Alert, Tooltip

All components are in `src/components/ui/`

---

## 🔧 Development

### Add New Challenge
Edit `src/lib/challenges.ts`:

```typescript
{
  id: '31',
  type: 'quiz',
  category: 'Blockchain',
  difficulty: 'easy',
  question: 'What is the block time of Base?',
  options: ['1s', '2s', '12s', '15s'],
  correctAnswer: '2s',
  explanation: 'Base has a 2-second block time.',
  rewardXP: 50,
  rewardTokens: 10,
}
```

### Add New Achievement
Edit `src/lib/achievements.ts`:

```typescript
{
  id: 'new_achievement',
  name: 'New Achievement',
  description: 'Description here',
  category: 'special',
  target: 10,
  rewardXP: 200,
  rewardTokens: 50,
}
```

### Deploy Contract Update
```bash
# Update contract code
# Recompile
npx hardhat compile

# Deploy new version
npx hardhat run scripts/deploy.js --network baseTestnet

# Update contract addresses in .env
NEXT_PUBLIC_TOKEN_CONTRACT_ADDRESS=<new_address>
```

---

## 📈 Roadmap

### Phase 1: MVP ✅
- [x] Daily challenge system
- [x] XP and streak tracking
- [x] Basic leaderboard
- [x] Farcaster auth
- [x] Smart contracts

### Phase 2: Enhanced Rewards 🚧
- [ ] Automated token distribution
- [ ] On-chain NFT minting
- [ ] IPFS metadata storage
- [ ] Liquidity pools

### Phase 3: Social Features
- [ ] Friend challenges (1v1)
- [ ] Team competitions
- [ ] Challenge marketplace
- [ ] User-generated content

### Phase 4: Gamification
- [ ] Daily tournaments
- [ ] Seasonal events
- [ ] Rare badge drops
- [ ] Achievement trading

---

## 🤝 Contributing

Contributions welcome! Please:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📝 License

MIT License - see [LICENSE](./LICENSE) for details

---

## 🔗 Links

- **Website**: [dailymind.xyz](https://dailymind.xyz) (coming soon)
- **Farcaster**: [@dailymind](https://warpcast.com/dailymind)
- **Base Docs**: [docs.base.org](https://docs.base.org/)
- **Farcaster Docs**: [docs.farcaster.xyz](https://docs.farcaster.xyz/)
- **OnchainKit**: [onchainkit.xyz](https://onchainkit.xyz/)

---

## 💬 Support

Need help?

- Join [Base Discord](https://discord.gg/buildonbase)
- Join [Farcaster Dev Chat](https://warpcast.com/~/channel/fc-devs)
- Open a [GitHub Issue](https://github.com/yourusername/farcaster-daily-mind/issues)

---

## 🙏 Acknowledgments

Built with:
- [Next.js](https://nextjs.org/)
- [Base](https://base.org/)
- [Farcaster](https://farcaster.xyz/)
- [OnchainKit](https://onchainkit.xyz/)
- [Supabase](https://supabase.com/)
- [Hardhat](https://hardhat.org/)
- [OpenZeppelin](https://openzeppelin.com/)
- [shadcn/ui](https://ui.shadcn.com/)

---

**Built with 💜 on Base**

*Challenge your mind. Earn rewards. Build on-chain.*
