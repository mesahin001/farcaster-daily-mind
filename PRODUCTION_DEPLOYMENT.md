# 🚀 Farcaster Daily Mind - Production Deployment Guide

Complete guide to deploying Farcaster Daily Mind to production on Base Testnet.

---

## 📋 Prerequisites

Before deploying, ensure you have:

- [ ] Node.js 18+ installed
- [ ] Wallet with Base Testnet ETH (get from [Base Sepolia Faucet](https://www.coinbase.com/faucets/base-ethereum-sepolia-faucet))
- [ ] Supabase account ([supabase.com](https://supabase.com))
- [ ] Vercel account ([vercel.com](https://vercel.com))
- [ ] Basescan API key ([basescan.org](https://basescan.org/apis))
- [ ] OnchainKit API key from Coinbase

---

## 🗂️ Step 1: Setup Supabase Database

### 1.1 Create Supabase Project

1. Go to [supabase.com](https://supabase.com) and create new project
2. Choose a region close to your users
3. Save your database password securely
4. Wait for project to finish provisioning

### 1.2 Run Database Schema

1. Open **SQL Editor** in Supabase dashboard
2. Copy contents of `supabase/schema.sql`
3. Paste and execute in SQL Editor
4. Verify tables were created successfully

### 1.3 Load Seed Data (Optional)

1. In SQL Editor, open new query
2. Copy contents of `supabase/seed.sql`
3. Execute to load sample challenges and test users

### 1.4 Get API Keys

1. Go to **Project Settings** → **API**
2. Copy:
   - Project URL → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon` public key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

---

## ⛓️ Step 2: Deploy Smart Contracts

### 2.1 Install Dependencies

```bash
npm install --save-dev hardhat @nomicfoundation/hardhat-toolbox
npm install @openzeppelin/contracts dotenv
```

### 2.2 Configure Environment

Create `.env` file in root:

```bash
# Wallet private key (DO NOT COMMIT)
PRIVATE_KEY=your_wallet_private_key_here

# Base Testnet RPC
BASE_TESTNET_RPC_URL=https://sepolia.base.org

# Basescan API key for verification
BASESCAN_API_KEY=your_basescan_api_key
```

⚠️ **IMPORTANT**: Add `.env` to `.gitignore` to prevent committing secrets!

### 2.3 Get Testnet ETH

1. Visit [Base Sepolia Faucet](https://www.coinbase.com/faucets/base-ethereum-sepolia-faucet)
2. Connect your wallet
3. Request testnet ETH (you'll need ~0.01 ETH for deployment)

### 2.4 Deploy Contracts

```bash
# Compile contracts
npx hardhat compile

# Deploy to Base Testnet
npx hardhat run scripts/deploy.js --network baseTestnet
```

**Expected Output:**
```
🚀 Starting deployment to Base Testnet...

📝 Deploying contracts with account: 0x...
💰 Account balance: 0.1 ETH

📦 Deploying DailyMindToken...
✅ DailyMindToken deployed to: 0x...

📦 Deploying MindBadge...
✅ MindBadge deployed to: 0x...

📊 Contract Details:
─────────────────────────────────────────
Token Name: Daily Mind Token
Token Symbol: MIND
Token Address: 0x...

Badge Name: Mind Badge
Badge Symbol: MBADGE
Badge Address: 0x...
─────────────────────────────────────────

💾 Deployment info saved to: deployments/deployment-baseTestnet-1234567890.json
💾 Contract addresses saved to .env.contracts

✨ Deployment complete!
```

### 2.5 Verify Contracts on Basescan

```bash
# Verify Token Contract
npx hardhat verify --network baseTestnet <TOKEN_ADDRESS> "<YOUR_WALLET_ADDRESS>"

# Verify Badge Contract
npx hardhat verify --network baseTestnet <BADGE_ADDRESS> "<YOUR_WALLET_ADDRESS>"
```

### 2.6 Save Contract Addresses

Copy addresses from `.env.contracts` to your main `.env` file:

```bash
NEXT_PUBLIC_TOKEN_CONTRACT_ADDRESS=0x...
NEXT_PUBLIC_BADGE_CONTRACT_ADDRESS=0x...
NEXT_PUBLIC_CHAIN_ID=84532
```

---

## 🌐 Step 3: Deploy Frontend to Vercel

### 3.1 Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit - Farcaster Daily Mind"
git branch -M main
git remote add origin https://github.com/yourusername/farcaster-daily-mind.git
git push -u origin main
```

### 3.2 Connect to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click **Add New Project**
3. Import your GitHub repository
4. Configure project:
   - Framework Preset: **Next.js**
   - Root Directory: `./`
   - Build Command: `npm run build`
   - Output Directory: `.next`

### 3.3 Configure Environment Variables

In Vercel project settings → **Environment Variables**, add:

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key

# Smart Contracts
NEXT_PUBLIC_TOKEN_CONTRACT_ADDRESS=0x...
NEXT_PUBLIC_BADGE_CONTRACT_ADDRESS=0x...
NEXT_PUBLIC_CHAIN_ID=84532

# Base Network
NEXT_PUBLIC_BASE_RPC_URL=https://sepolia.base.org

# OnchainKit
NEXT_PUBLIC_ONCHAINKIT_API_KEY=your-coinbase-api-key

# Farcaster
NEXT_PUBLIC_FARCASTER_APP_NAME=Farcaster Daily Mind
NEXT_PUBLIC_FARCASTER_APP_URL=https://your-app.vercel.app

# App Config
NEXT_PUBLIC_APP_NAME=Farcaster Daily Mind
NEXT_PUBLIC_APP_URL=https://your-app.vercel.app
NEXT_PUBLIC_APP_DESCRIPTION=Solve daily puzzles. Earn tokens & NFTs.
```

### 3.4 Deploy

1. Click **Deploy**
2. Wait for build to complete (~2-3 minutes)
3. Visit your deployment URL: `https://your-app.vercel.app`

---

## 📱 Step 4: Configure Farcaster MiniApp

### 4.1 Update Farcaster Manifest

The manifest is automatically configured at `public/.well-known/farcaster.json`:

```json
{
  "accountAssociation": {
    "header": "...",
    "payload": "...",
    "signature": "..."
  },
  "frame": {
    "version": "1",
    "name": "Farcaster Daily Mind",
    "iconUrl": "https://your-app.vercel.app/icon.png",
    "splashImageUrl": "https://your-app.vercel.app/splash.png",
    "splashBackgroundColor": "#6366f1",
    "homeUrl": "https://your-app.vercel.app",
    "webhookUrl": "https://your-app.vercel.app/api/webhook"
  }
}
```

### 4.2 Create App Icons

Create these images in `public/`:

1. **icon.png** - 200x200px app icon
2. **splash.png** - 400x400px splash screen

### 4.3 Submit to Farcaster Directory

1. Visit [Farcaster MiniApp Directory](https://miniapps.farcaster.xyz/)
2. Click **Submit App**
3. Provide:
   - App URL: `https://your-app.vercel.app`
   - Manifest URL: `https://your-app.vercel.app/.well-known/farcaster.json`
   - Category: Games, Education
4. Submit for review

---

## 🧪 Step 5: Testing

### 5.1 Test Smart Contracts

```bash
# Run Hardhat tests
npx hardhat test

# Test on Base Testnet
npx hardhat run scripts/test-contracts.js --network baseTestnet
```

### 5.2 Test Frontend Locally

```bash
npm run dev
```

Visit `http://localhost:3000` and test:
- [ ] Farcaster authentication
- [ ] Daily challenge loading
- [ ] Answer submission
- [ ] XP and streak tracking
- [ ] Leaderboard display
- [ ] Achievement unlocks
- [ ] Referral system

### 5.3 Test in Warpcast

1. Open Warpcast mobile app
2. Navigate to your MiniApp URL
3. Test full user flow:
   - Login with Farcaster
   - Complete daily challenge
   - Check rewards
   - View leaderboard
   - Share results

---

## 🔐 Step 6: Security Checklist

- [ ] All private keys stored in environment variables (never committed)
- [ ] `.env` file added to `.gitignore`
- [ ] Supabase Row Level Security (RLS) enabled
- [ ] Smart contracts verified on Basescan
- [ ] API endpoints rate-limited
- [ ] CORS properly configured
- [ ] User input sanitized
- [ ] SQL injection prevention in place

---

## 📊 Step 7: Monitoring & Analytics

### 7.1 Set up Vercel Analytics

1. Go to Vercel dashboard → **Analytics**
2. Enable for your project
3. Monitor page views, load times, errors

### 7.2 Supabase Monitoring

1. Open Supabase dashboard → **Database**
2. Monitor:
   - Active connections
   - Query performance
   - Storage usage

### 7.3 Smart Contract Monitoring

1. Use [Base Sepolia Explorer](https://sepolia.basescan.org/)
2. Add contracts to watch list
3. Set up alerts for:
   - Large transactions
   - Contract interactions
   - Error events

---

## 🚀 Step 8: Production Mainnet (When Ready)

### 8.1 Deploy to Base Mainnet

```bash
# Update .env with mainnet RPC
BASE_MAINNET_RPC_URL=https://mainnet.base.org

# Deploy contracts
npx hardhat run scripts/deploy.js --network base

# Verify contracts
npx hardhat verify --network base <ADDRESS> "<OWNER>"
```

### 8.2 Update Environment Variables

Update Vercel env vars:
```bash
NEXT_PUBLIC_CHAIN_ID=8453
NEXT_PUBLIC_BASE_RPC_URL=https://mainnet.base.org
NEXT_PUBLIC_TOKEN_CONTRACT_ADDRESS=<mainnet_token_address>
NEXT_PUBLIC_BADGE_CONTRACT_ADDRESS=<mainnet_badge_address>
```

### 8.3 Redeploy Frontend

```bash
git add .
git commit -m "Deploy to Base Mainnet"
git push
```

Vercel will auto-deploy the update.

---

## 🐛 Troubleshooting

### Contract Deployment Fails

**Issue**: "Insufficient funds for gas"
- **Solution**: Get more testnet ETH from faucet

**Issue**: "Nonce too high"
- **Solution**: `npx hardhat clean`, then redeploy

### Frontend Build Fails

**Issue**: Missing environment variables
- **Solution**: Check all required env vars in Vercel settings

**Issue**: Type errors
- **Solution**: Run `npm run build` locally to catch errors

### Supabase Connection Fails

**Issue**: "Invalid API key"
- **Solution**: Verify `anon` key is correct (not service_role key)

**Issue**: RLS blocking queries
- **Solution**: Review RLS policies in Supabase dashboard

---

## 📚 Additional Resources

- [Base Docs](https://docs.base.org/)
- [Supabase Docs](https://supabase.com/docs)
- [Next.js Docs](https://nextjs.org/docs)
- [Hardhat Docs](https://hardhat.org/docs)
- [Farcaster Docs](https://docs.farcaster.xyz/)
- [OnchainKit Docs](https://onchainkit.xyz/)

---

## 🎉 Congratulations!

Your Farcaster Daily Mind app is now live! 🧠✨

**Next Steps:**
1. Share your app on Farcaster
2. Gather user feedback
3. Monitor analytics
4. Iterate and improve
5. Launch reward campaigns
6. Build community

Need help? Join the [Base Discord](https://discord.gg/buildonbase) or [Farcaster Dev Chat](https://warpcast.com/~/channel/fc-devs).

---

**Built with 💜 on Base**
