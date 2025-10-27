'use client';

import { useEffect, useState } from 'react';

interface RewardAnimationProps {
  show: boolean;
  xp: number;
  tokens: string;
}

export function RewardAnimation({ show, xp, tokens }: RewardAnimationProps) {
  const [visible, setVisible] = useState<boolean>(false);

  useEffect(() => {
    if (show) {
      setVisible(true);
      const timer = setTimeout(() => setVisible(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [show]);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
      <div className="animate-bounce">
        <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-8 py-4 rounded-full shadow-2xl text-center">
          <div className="text-3xl font-bold mb-2">🎉 Rewards!</div>
          <div className="text-lg">+{xp} XP</div>
          <div className="text-lg">+{tokens} $MIND</div>
        </div>
      </div>
    </div>
  );
}
