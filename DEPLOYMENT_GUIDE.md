# 🚀 Farcaster Daily Mind - Deployment Guide

## Overview

Farcaster Daily Mind is a gamified daily challenge app built for Farcaster, featuring:
- Daily mental challenges (crypto trivia, logic puzzles, riddles)
- XP and streak tracking
- ERC-20 token rewards ($MIND)
- NFT badges for milestones
- Farcaster authentication & sharing

---

## 📋 Prerequisites

- Node.js 18+ and pnpm
- A Farcaster account
- A wallet on Base network
- Alchemy or Infura API key (for RPC)
- (Optional) Coinbase Commerce account for monetization
- Supabase account for production database

---

## 🔧 Environment Setup

Create a `.env.local` file in the root directory:

```bash
# Farcaster
NEXT_PUBLIC_HOST=your-domain.com
FARCASTER_API_KEY=your_farcaster_api_key

# Base Network (via Alchemy/Infura)
NEXT_PUBLIC_BASE_RPC_URL=https://base-mainnet.g.alchemy.com/v2/YOUR_KEY

# Smart Contracts (after deployment)
NEXT_PUBLIC_MIND_TOKEN_ADDRESS=0x...
NEXT_PUBLIC_MIND_BADGE_ADDRESS=0x...

# Backend Wallet (for signing reward transactions)
PRIVATE_KEY=your_private_key_here

# (Optional) Supabase
SUPABASE_URL=your_supabase_url
SUPABASE_KEY=your_supabase_key
```

---

## 📦 Installation

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start
```

---

## 🪙 Smart Contract Deployment

### 1. Deploy MIND Token (ERC-20)

Create `contracts/DailyMindToken.sol`:

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract DailyMindToken is ERC20, Ownable {
    constructor() ERC20("Daily Mind Token", "MIND") Ownable(msg.sender) {
        _mint(msg.sender, 1000000 * 10 ** decimals()); // 1M initial supply
    }

    function mint(address to, uint256 amount) public onlyOwner {
        _mint(to, amount);
    }
}
```

### 2. Deploy MIND Badge NFT (ERC-721)

Create `contracts/MindBadge.sol`:

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract MindBadge is ERC721, ERC721URIStorage, Ownable {
    uint256 private _tokenIdCounter;

    constructor() ERC721("Mind Badge", "MBADGE") Ownable(msg.sender) {}

    function mint(address to, string memory uri) public onlyOwner returns (uint256) {
        uint256 tokenId = _tokenIdCounter;
        _tokenIdCounter += 1;
        _safeMint(to, tokenId);
        _setTokenURI(tokenId, uri);
        return tokenId;
    }

    function tokenURI(uint256 tokenId)
        public
        view
        override(ERC721, ERC721URIStorage)
        returns (string memory)
    {
        return super.tokenURI(tokenId);
    }

    function supportsInterface(bytes4 interfaceId)
        public
        view
        override(ERC721, ERC721URIStorage)
        returns (bool)
    {
        return super.supportsInterface(interfaceId);
    }
}
```

### 3. Hardhat Configuration

Create `hardhat.config.js`:

```javascript
require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config();

module.exports = {
  solidity: "0.8.20",
  networks: {
    baseMainnet: {
      url: process.env.BASE_RPC_URL,
      accounts: [process.env.PRIVATE_KEY],
      chainId: 8453,
    },
    baseTestnet: {
      url: "https://sepolia.base.org",
      accounts: [process.env.PRIVATE_KEY],
      chainId: 84532,
    }
  },
  etherscan: {
    apiKey: {
      base: process.env.BASESCAN_API_KEY,
    },
  },
};
```

### 4. Deploy Script

Create `scripts/deploy.js`:

```javascript
const hre = require("hardhat");

async function main() {
  // Deploy MIND Token
  console.log("Deploying MIND Token...");
  const MindToken = await hre.ethers.getContractFactory("DailyMindToken");
  const mindToken = await MindToken.deploy();
  await mindToken.deployed();
  console.log("✅ MIND Token deployed to:", mindToken.address);

  // Deploy Mind Badge NFT
  console.log("Deploying Mind Badge NFT...");
  const MindBadge = await hre.ethers.getContractFactory("MindBadge");
  const mindBadge = await MindBadge.deploy();
  await mindBadge.deployed();
  console.log("✅ Mind Badge NFT deployed to:", mindBadge.address);

  console.log("\n📝 Update your .env.local with:");
  console.log(`NEXT_PUBLIC_MIND_TOKEN_ADDRESS=${mindToken.address}`);
  console.log(`NEXT_PUBLIC_MIND_BADGE_ADDRESS=${mindBadge.address}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
```

### 5. Deploy to Base Testnet

```bash
# Install Hardhat
npm install --save-dev hardhat @nomicfoundation/hardhat-toolbox

# Initialize Hardhat
npx hardhat init

# Deploy to Base Testnet
npx hardhat run scripts/deploy.js --network baseTestnet

# Verify contracts
npx hardhat verify --network baseTestnet <TOKEN_ADDRESS>
npx hardhat verify --network baseTestnet <BADGE_ADDRESS>
```

---

## 🗄️ Database Setup (Supabase)

### SQL Schema

```sql
-- Users table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  fid INTEGER UNIQUE NOT NULL,
  username TEXT,
  wallet_address TEXT,
  total_xp INTEGER DEFAULT 0,
  current_streak INTEGER DEFAULT 0,
  longest_streak INTEGER DEFAULT 0,
  total_challenges_completed INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Challenges table
CREATE TABLE challenges (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  type TEXT NOT NULL,
  difficulty TEXT NOT NULL,
  question TEXT NOT NULL,
  options JSONB NOT NULL,
  correct_answer INTEGER NOT NULL,
  answer_hash TEXT NOT NULL,
  reward_xp INTEGER NOT NULL,
  reward_tokens TEXT NOT NULL,
  explanation TEXT NOT NULL,
  category TEXT NOT NULL,
  active_date DATE NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

-- User progress table
CREATE TABLE user_progress (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id),
  challenge_id UUID REFERENCES challenges(id),
  is_correct BOOLEAN NOT NULL,
  completed_at TIMESTAMP DEFAULT NOW(),
  xp_earned INTEGER NOT NULL,
  tokens_earned TEXT NOT NULL
);

-- Rewards table
CREATE TABLE rewards (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id),
  type TEXT NOT NULL, -- 'token' or 'badge'
  token_amount TEXT,
  nft_token_id INTEGER,
  transaction_hash TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Badges table
CREATE TABLE badges (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id),
  badge_type TEXT NOT NULL, -- '7day', '30day', '100day'
  earned_date TIMESTAMP DEFAULT NOW(),
  token_id INTEGER,
  metadata_uri TEXT
);
```

---

## 🎨 Farcaster MiniApp Configuration

Create `public/.well-known/farcaster.json`:

```json
{
  "accountAssociation": {
    "header": "",
    "payload": "",
    "signature": ""
  },
  "frame": {
    "version": "1",
    "name": "Farcaster Daily Mind",
    "iconUrl": "https://your-domain.com/icon.png",
    "homeUrl": "https://your-domain.com",
    "imageUrl": "https://your-domain.com/og-image.png",
    "buttonTitle": "Open App",
    "splashImageUrl": "https://your-domain.com/splash.png",
    "splashBackgroundColor": "#8B5CF6",
    "webhookUrl": "https://your-domain.com/api/webhook"
  }
}
```

---

## 🚀 Deploy Frontend

### Vercel Deployment

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard
# Go to Settings > Environment Variables
```

### Alternative: Railway/Render

```bash
# Push to GitHub
git push origin main

# Connect repository to Railway/Render
# Add environment variables
# Deploy
```

---

## 🔗 API Routes

### GET /api/challenge
Returns today's challenge (sanitized)

### POST /api/challenge
Verifies user's answer

```json
{
  "answerIndex": 1,
  "fid": 123456
}
```

### GET /api/auth/me
Returns authenticated Farcaster user info

---

## 🧪 Testing

```bash
# Run tests
npm test

# Test API endpoints
curl http://localhost:3000/api/challenge
```

---

## 📱 Testing in Farcaster

1. Deploy your app to a public URL
2. Update `farcaster.json` with your URL
3. Open your app URL in Warpcast mobile app
4. Grant necessary permissions
5. Test all features

---

## 🔐 Security Considerations

1. **Never expose private keys** - Use environment variables
2. **Rate limit API endpoints** - Prevent abuse
3. **Validate all inputs** - Sanitize user data
4. **Use HTTPS** - Encrypt all communications
5. **Implement CORS** - Restrict origins
6. **Audit smart contracts** - Before mainnet deployment

---

## 🎯 Post-Deployment Checklist

- [ ] Smart contracts deployed and verified
- [ ] Environment variables configured
- [ ] Database tables created and indexed
- [ ] Frontend deployed to production
- [ ] Farcaster manifest configured
- [ ] API endpoints tested
- [ ] Wallet integration working
- [ ] Challenge rotation working
- [ ] Reward distribution tested
- [ ] Analytics configured (optional)

---

## 📊 Analytics Integration (Optional)

Add PostHog or similar for tracking:

```typescript
// src/lib/analytics.ts
import posthog from 'posthog-js';

posthog.init('YOUR_API_KEY', {
  api_host: 'https://app.posthog.com'
});

export { posthog };
```

---

## 🆘 Troubleshooting

### Issue: Farcaster SDK not loading
- Ensure `sdk.actions.ready()` is called
- Check browser console for errors
- Verify you're testing in Farcaster app

### Issue: Wallet not connecting
- Check Base RPC URL is correct
- Verify OnchainKit API key
- Ensure wallet has Base network added

### Issue: Smart contract calls failing
- Check contract addresses in `.env`
- Verify gas settings
- Ensure wallet has ETH for gas

---

## 🎉 Next Steps

1. **Monetization**: Add Coinbase Commerce checkout
2. **Social Features**: Leaderboards, friend challenges
3. **More Challenges**: Expand the challenge pool
4. **Mobile App**: Build native iOS/Android
5. **Community**: Launch Discord/Telegram

---

## 📚 Resources

- [Farcaster MiniApp Docs](https://miniapps.farcaster.xyz/)
- [OnchainKit Docs](https://onchainkit.xyz/)
- [Base Network Docs](https://docs.base.org/)
- [Hardhat Docs](https://hardhat.org/)
- [Supabase Docs](https://supabase.com/docs)

---

**Built with ❤️ by Modu on Ohara**
