import type { Challenge } from '@/types/challenge';
import { createHash } from 'crypto';

// Helper to hash answers (for verification)
export function hashAnswer(answer: string): string {
  return createHash('sha256').update(answer.toLowerCase().trim()).digest('hex');
}

// Daily challenge pool
export const CHALLENGES: Challenge[] = [
  {
    id: '1',
    type: 'crypto',
    difficulty: 'easy',
    question: 'What is the native token of the Base network?',
    options: ['BASE', 'ETH', 'USDC', 'MIND'],
    correctAnswer: 1,
    answerHash: hashAnswer('ETH'),
    rewardXP: 10,
    rewardTokens: '5',
    explanation: 'Base uses ETH as its native token, just like Ethereum mainnet!',
    category: 'blockchain'
  },
  {
    id: '2',
    type: 'logic',
    difficulty: 'medium',
    question: 'If it takes 5 machines 5 minutes to make 5 widgets, how long would it take 100 machines to make 100 widgets?',
    options: ['5 minutes', '10 minutes', '20 minutes', '100 minutes'],
    correctAnswer: 0,
    answerHash: hashAnswer('5 minutes'),
    rewardXP: 15,
    rewardTokens: '10',
    explanation: 'Each machine makes 1 widget in 5 minutes, so 100 machines make 100 widgets in 5 minutes!',
    category: 'logic'
  },
  {
    id: '3',
    type: 'riddle',
    difficulty: 'medium',
    question: 'I speak without a mouth and hear without ears. I have no body, but come alive with the wind. What am I?',
    options: ['A ghost', 'An echo', 'A shadow', 'A whisper'],
    correctAnswer: 1,
    answerHash: hashAnswer('An echo'),
    rewardXP: 15,
    rewardTokens: '10',
    explanation: 'An echo is a sound that reflects off surfaces and comes alive with the wind!',
    category: 'riddles'
  },
  {
    id: '4',
    type: 'crypto',
    difficulty: 'hard',
    question: 'What consensus mechanism does Ethereum currently use?',
    options: ['Proof of Work', 'Proof of Stake', 'Proof of Authority', 'Delegated Proof of Stake'],
    correctAnswer: 1,
    answerHash: hashAnswer('Proof of Stake'),
    rewardXP: 20,
    rewardTokens: '15',
    explanation: 'Ethereum transitioned to Proof of Stake in September 2022 with "The Merge"!',
    category: 'blockchain'
  },
  {
    id: '5',
    type: 'quiz',
    difficulty: 'easy',
    question: 'In which year was Bitcoin created?',
    options: ['2007', '2008', '2009', '2010'],
    correctAnswer: 2,
    answerHash: hashAnswer('2009'),
    rewardXP: 10,
    rewardTokens: '5',
    explanation: 'Bitcoin was created by Satoshi Nakamoto in 2009!',
    category: 'crypto-history'
  },
  {
    id: '6',
    type: 'logic',
    difficulty: 'hard',
    question: 'A farmer has 17 sheep. All but 9 die. How many sheep are left?',
    options: ['8', '9', '0', '17'],
    correctAnswer: 1,
    answerHash: hashAnswer('9'),
    rewardXP: 20,
    rewardTokens: '15',
    explanation: '"All but 9" means 9 sheep survive!',
    category: 'logic'
  },
  {
    id: '7',
    type: 'crypto',
    difficulty: 'medium',
    question: 'What does "GM" stand for in crypto culture?',
    options: ['General Manager', 'Good Morning', 'Gas Money', 'Grand Master'],
    correctAnswer: 1,
    answerHash: hashAnswer('Good Morning'),
    rewardXP: 15,
    rewardTokens: '10',
    explanation: 'GM (Good Morning) is a friendly greeting in the crypto community!',
    category: 'crypto-culture'
  },
  {
    id: '8',
    type: 'quiz',
    difficulty: 'easy',
    question: 'Which blockchain is known for having the cheapest transaction fees?',
    options: ['Bitcoin', 'Ethereum', 'Base', 'Solana'],
    correctAnswer: 3,
    answerHash: hashAnswer('Solana'),
    rewardXP: 10,
    rewardTokens: '5',
    explanation: 'Solana is known for its ultra-low transaction fees, often fractions of a cent!',
    category: 'blockchain'
  },
  {
    id: '9',
    type: 'riddle',
    difficulty: 'hard',
    question: 'The more you take, the more you leave behind. What am I?',
    options: ['Memories', 'Footsteps', 'Time', 'Photographs'],
    correctAnswer: 1,
    answerHash: hashAnswer('Footsteps'),
    rewardXP: 20,
    rewardTokens: '15',
    explanation: 'The more steps you take, the more footprints you leave behind!',
    category: 'riddles'
  },
  {
    id: '10',
    type: 'crypto',
    difficulty: 'medium',
    question: 'What is Farcaster?',
    options: ['A DeFi protocol', 'A decentralized social network', 'An NFT marketplace', 'A Layer 2 blockchain'],
    correctAnswer: 1,
    answerHash: hashAnswer('A decentralized social network'),
    rewardXP: 15,
    rewardTokens: '10',
    explanation: 'Farcaster is a decentralized social network protocol built on Ethereum!',
    category: 'web3-social'
  },
  {
    id: '11',
    type: 'defi',
    difficulty: 'medium',
    question: 'What does TVL stand for in DeFi?',
    options: ['Total Value Locked', 'Trading Volume Limit', 'Token Valuation Level', 'Transfer Verification Layer'],
    correctAnswer: 0,
    answerHash: hashAnswer('Total Value Locked'),
    rewardXP: 15,
    rewardTokens: '10',
    explanation: 'TVL (Total Value Locked) measures the total value of assets deposited in a DeFi protocol!',
    category: 'defi'
  },
  {
    id: '12',
    type: 'nft',
    difficulty: 'easy',
    question: 'What does NFT stand for?',
    options: ['Non-Fungible Token', 'New Financial Technology', 'Network File Transfer', 'Next Future Trade'],
    correctAnswer: 0,
    answerHash: hashAnswer('Non-Fungible Token'),
    rewardXP: 10,
    rewardTokens: '5',
    explanation: 'NFT stands for Non-Fungible Token - a unique digital asset on the blockchain!',
    category: 'nft'
  },
  {
    id: '13',
    type: 'math',
    difficulty: 'hard',
    question: 'If a token price doubles every week, and starts at $1, what will it be after 4 weeks?',
    options: ['$8', '$16', '$32', '$64'],
    correctAnswer: 1,
    answerHash: hashAnswer('$16'),
    rewardXP: 20,
    rewardTokens: '15',
    explanation: 'Week 1: $2, Week 2: $4, Week 3: $8, Week 4: $16. It doubles each time!',
    category: 'math'
  },
  {
    id: '14',
    type: 'crypto',
    difficulty: 'hard',
    question: 'What is a smart contract?',
    options: ['A legal document', 'Self-executing code on blockchain', 'A crypto wallet', 'A trading strategy'],
    correctAnswer: 1,
    answerHash: hashAnswer('Self-executing code on blockchain'),
    rewardXP: 20,
    rewardTokens: '15',
    explanation: 'Smart contracts are self-executing programs that run on blockchain when conditions are met!',
    category: 'blockchain'
  },
  {
    id: '15',
    type: 'logic',
    difficulty: 'easy',
    question: 'You have 3 apples and you take away 2. How many do you have?',
    options: ['1', '2', '3', '5'],
    correctAnswer: 1,
    answerHash: hashAnswer('2'),
    rewardXP: 10,
    rewardTokens: '5',
    explanation: 'You took away 2 apples, so YOU have 2 apples!',
    category: 'logic'
  },
  {
    id: '16',
    type: 'defi',
    difficulty: 'hard',
    question: 'What is impermanent loss in liquidity pools?',
    options: ['Permanent loss of tokens', 'Temporary loss vs holding', 'Gas fee costs', 'Slippage fees'],
    correctAnswer: 1,
    answerHash: hashAnswer('Temporary loss vs holding'),
    rewardXP: 20,
    rewardTokens: '15',
    explanation: 'Impermanent loss is the temporary loss LPs face vs just holding tokens when prices diverge!',
    category: 'defi'
  },
  {
    id: '17',
    type: 'riddle',
    difficulty: 'easy',
    question: 'What has keys but no locks, space but no room, and you can enter but not go inside?',
    options: ['A house', 'A keyboard', 'A car', 'A phone'],
    correctAnswer: 1,
    answerHash: hashAnswer('A keyboard'),
    rewardXP: 10,
    rewardTokens: '5',
    explanation: 'A keyboard has keys, a space bar, and an enter key!',
    category: 'riddles'
  },
  {
    id: '18',
    type: 'crypto',
    difficulty: 'medium',
    question: 'What is gas in Ethereum?',
    options: ['Fuel for cars', 'Transaction fee unit', 'A token name', 'Mining reward'],
    correctAnswer: 1,
    answerHash: hashAnswer('Transaction fee unit'),
    rewardXP: 15,
    rewardTokens: '10',
    explanation: 'Gas is the unit that measures computational effort on Ethereum for transactions!',
    category: 'blockchain'
  },
  {
    id: '19',
    type: 'nft',
    difficulty: 'medium',
    question: 'Which NFT collection features pixelated characters?',
    options: ['Bored Apes', 'CryptoPunks', 'Azuki', 'Doodles'],
    correctAnswer: 1,
    answerHash: hashAnswer('CryptoPunks'),
    rewardXP: 15,
    rewardTokens: '10',
    explanation: 'CryptoPunks are 10,000 unique pixelated characters, one of the first NFT projects!',
    category: 'nft'
  },
  {
    id: '20',
    type: 'math',
    difficulty: 'medium',
    question: 'If you invest $100 with 10% APY compounded yearly, how much after 2 years?',
    options: ['$110', '$120', '$121', '$125'],
    correctAnswer: 2,
    answerHash: hashAnswer('$121'),
    rewardXP: 15,
    rewardTokens: '10',
    explanation: 'Year 1: $110 (100 + 10%). Year 2: $121 (110 + 11%). Compound interest!',
    category: 'math'
  },
  {
    id: '21',
    type: 'defi',
    difficulty: 'easy',
    question: 'What does DEX stand for?',
    options: ['Digital Exchange', 'Decentralized Exchange', 'Direct Exchange', 'Data Exchange'],
    correctAnswer: 1,
    answerHash: hashAnswer('Decentralized Exchange'),
    rewardXP: 10,
    rewardTokens: '5',
    explanation: 'DEX (Decentralized Exchange) allows peer-to-peer crypto trading without intermediaries!',
    category: 'defi'
  },
  {
    id: '22',
    type: 'logic',
    difficulty: 'hard',
    question: 'A bat and ball cost $1.10. The bat costs $1 more than the ball. How much is the ball?',
    options: ['$0.10', '$0.05', '$0.15', '$0.20'],
    correctAnswer: 1,
    answerHash: hashAnswer('$0.05'),
    rewardXP: 20,
    rewardTokens: '15',
    explanation: 'Ball is $0.05, bat is $1.05. The bat costs $1 MORE than the ball!',
    category: 'logic'
  },
  {
    id: '23',
    type: 'crypto',
    difficulty: 'easy',
    question: 'What is a crypto wallet?',
    options: ['A physical wallet', 'Digital storage for crypto', 'A bank account', 'A mining device'],
    correctAnswer: 1,
    answerHash: hashAnswer('Digital storage for crypto'),
    rewardXP: 10,
    rewardTokens: '5',
    explanation: 'A crypto wallet stores your private keys and allows you to manage your crypto assets!',
    category: 'blockchain'
  },
  {
    id: '24',
    type: 'nft',
    difficulty: 'hard',
    question: 'What is the ERC-721 standard?',
    options: ['Fungible tokens', 'Non-fungible tokens', 'Stablecoins', 'Governance tokens'],
    correctAnswer: 1,
    answerHash: hashAnswer('Non-fungible tokens'),
    rewardXP: 20,
    rewardTokens: '15',
    explanation: 'ERC-721 is the Ethereum standard for NFTs - unique, non-interchangeable tokens!',
    category: 'nft'
  },
  {
    id: '25',
    type: 'riddle',
    difficulty: 'medium',
    question: 'The more of this there is, the less you see. What is it?',
    options: ['Light', 'Darkness', 'Fog', 'Water'],
    correctAnswer: 1,
    answerHash: hashAnswer('Darkness'),
    rewardXP: 15,
    rewardTokens: '10',
    explanation: 'The more darkness there is, the less you can see!',
    category: 'riddles'
  },
  {
    id: '26',
    type: 'defi',
    difficulty: 'medium',
    question: 'What is yield farming?',
    options: ['Growing crops', 'Earning rewards by providing liquidity', 'Mining crypto', 'Staking NFTs'],
    correctAnswer: 1,
    answerHash: hashAnswer('Earning rewards by providing liquidity'),
    rewardXP: 15,
    rewardTokens: '10',
    explanation: 'Yield farming is earning rewards by providing liquidity to DeFi protocols!',
    category: 'defi'
  },
  {
    id: '27',
    type: 'math',
    difficulty: 'easy',
    question: 'If 1 ETH = $2000 and gas costs 0.001 ETH, how much is gas in USD?',
    options: ['$1', '$2', '$5', '$10'],
    correctAnswer: 1,
    answerHash: hashAnswer('$2'),
    rewardXP: 10,
    rewardTokens: '5',
    explanation: '0.001 ETH × $2000 = $2. Simple multiplication!',
    category: 'math'
  },
  {
    id: '28',
    type: 'crypto',
    difficulty: 'medium',
    question: 'What does WAGMI mean in crypto culture?',
    options: ['We All Get Money In', 'We Are Gonna Make It', 'Whales Are Getting More Income', 'Wait And Get More Interest'],
    correctAnswer: 1,
    answerHash: hashAnswer('We Are Gonna Make It'),
    rewardXP: 15,
    rewardTokens: '10',
    explanation: 'WAGMI (We Are Gonna Make It) is an optimistic crypto community saying!',
    category: 'crypto-culture'
  },
  {
    id: '29',
    type: 'logic',
    difficulty: 'medium',
    question: 'What comes next? 2, 4, 8, 16, __',
    options: ['24', '32', '20', '18'],
    correctAnswer: 1,
    answerHash: hashAnswer('32'),
    rewardXP: 15,
    rewardTokens: '10',
    explanation: 'Each number doubles: 2×2=4, 4×2=8, 8×2=16, 16×2=32!',
    category: 'logic'
  },
  {
    id: '30',
    type: 'crypto',
    difficulty: 'hard',
    question: 'What is the purpose of Layer 2 solutions like Base?',
    options: ['Replace Ethereum', 'Scale transactions', 'Mine Bitcoin', 'Create NFTs'],
    correctAnswer: 1,
    answerHash: hashAnswer('Scale transactions'),
    rewardXP: 20,
    rewardTokens: '15',
    explanation: 'Layer 2 solutions like Base scale Ethereum by processing transactions off-chain!',
    category: 'blockchain'
  }
];

// Get challenge for today (deterministic based on date)
export function getTodayChallenge(): Challenge {
  const today = new Date();
  const dayOfYear = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000);
  const index = dayOfYear % CHALLENGES.length;
  return CHALLENGES[index];
}

// Verify answer
export function verifyAnswer(challenge: Challenge, answerIndex: number): boolean {
  return answerIndex === challenge.correctAnswer;
}
