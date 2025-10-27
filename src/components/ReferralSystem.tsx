'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { sdk } from '@farcaster/miniapp-sdk';

interface ReferralSystemProps {
  userFid: number;
  referralsCount: number;
  referralBonus: number;
}

export function ReferralSystem({ userFid, referralsCount, referralBonus }: ReferralSystemProps) {
  const [copied, setCopied] = useState<boolean>(false);
  const referralLink: string = `https://dailymind.xyz?ref=${userFid}`;

  const handleCopy = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(referralLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Error copying link:', error);
    }
  };

  const handleShareInvite = async (): Promise<void> => {
    try {
      await sdk.actions.composeCast({
        text: `🧠 Join me on Farcaster Daily Mind!\n\nSolve daily puzzles, earn $MIND tokens & unlock NFT badges 🏆\n\nUse my link to get bonus rewards: ${referralLink}`,
        embeds: [],
      });
    } catch (error) {
      console.error('Error sharing invite:', error);
    }
  };

  const bonusPerReferral: number = 50; // XP bonus per referral
  const nextMilestone: number = Math.ceil((referralsCount + 1) / 5) * 5;
  const milestoneProgress: number = (referralsCount % 5) / 5 * 100;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <span>🎁</span>
          <span>Invite Friends</span>
        </CardTitle>
        <CardDescription>
          Earn {bonusPerReferral} XP for each friend who joins!
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 bg-purple-50 dark:bg-purple-950 rounded-lg text-center">
            <div className="text-3xl font-bold text-purple-600">{referralsCount}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Friends Invited</div>
          </div>
          <div className="p-4 bg-green-50 dark:bg-green-950 rounded-lg text-center">
            <div className="text-3xl font-bold text-green-600">{referralBonus}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Bonus XP Earned</div>
          </div>
        </div>

        {/* Milestone Progress */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium">Next Milestone: {nextMilestone} friends</span>
            <Badge variant="outline">{referralsCount % 5}/5</Badge>
          </div>
          <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-500"
              style={{ width: `${milestoneProgress}%` }}
            />
          </div>
          <p className="text-xs text-gray-600 dark:text-gray-400">
            Every 5 referrals unlocks a special bonus reward! 🎉
          </p>
        </div>

        {/* Referral Link */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Your Referral Link</label>
          <div className="flex gap-2">
            <Input 
              value={referralLink} 
              readOnly 
              className="flex-1 font-mono text-sm"
            />
            <Button onClick={handleCopy} variant="outline">
              {copied ? '✓ Copied!' : '📋 Copy'}
            </Button>
          </div>
        </div>

        {/* Share Button */}
        <Button 
          onClick={handleShareInvite} 
          className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
        >
          📢 Share on Farcaster
        </Button>

        {/* Rewards Breakdown */}
        <div className="p-4 bg-blue-50 dark:bg-blue-950 rounded-lg space-y-2">
          <div className="font-medium text-sm">Referral Rewards:</div>
          <div className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
            <div className="flex justify-between">
              <span>• Each friend joins</span>
              <span className="font-bold text-green-600">+{bonusPerReferral} XP</span>
            </div>
            <div className="flex justify-between">
              <span>• 5 friends milestone</span>
              <span className="font-bold text-purple-600">+100 $MIND</span>
            </div>
            <div className="flex justify-between">
              <span>• 10 friends milestone</span>
              <span className="font-bold text-blue-600">Exclusive NFT Badge</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
