'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';

export function Countdown() {
  const [timeLeft, setTimeLeft] = useState<string>('');

  useEffect(() => {
    const calculateTimeLeft = (): void => {
      const now: Date = new Date();
      const tomorrow: Date = new Date(now);
      tomorrow.setDate(tomorrow.getDate() + 1);
      tomorrow.setHours(0, 0, 0, 0);

      const diff: number = tomorrow.getTime() - now.getTime();
      const hours: number = Math.floor(diff / (1000 * 60 * 60));
      const minutes: number = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds: number = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft(`${hours}h ${minutes}m ${seconds}s`);
    };

    calculateTimeLeft();
    const interval = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <Card className="bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0">
      <CardContent className="pt-6">
        <div className="text-center">
          <div className="text-sm font-medium mb-1">Next Challenge In</div>
          <div className="text-3xl font-bold font-mono">{timeLeft}</div>
        </div>
      </CardContent>
    </Card>
  );
}
