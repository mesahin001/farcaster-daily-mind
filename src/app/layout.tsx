import type { Metadata } from 'next'
import '@coinbase/onchainkit/styles.css';
import './globals.css';
import type { ReactNode } from 'react';
import { Providers } from './providers';
import FarcasterWrapper from "@/components/FarcasterWrapper";

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
        <html lang="en">
          <body>
            <Providers>
      <FarcasterWrapper>
        {children}
      </FarcasterWrapper>
      </Providers>
          </body>
        </html>
      );
}

export const metadata: Metadata = {
        title: "Farcaster Daily Mind",
        description: "Solve daily puzzles on Farcaster MiniApp. Earn $MIND tokens and NFT badges by engaging with fun challenges and maintaining activity streaks. Start your daily mental workout now!",
        other: { "fc:frame": JSON.stringify({"version":"next","imageUrl":"https://usdozf7pplhxfvrl.public.blob.vercel-storage.com/thumbnail_07c0f244-36a3-4fa5-9479-026403d66342-9Dq8WesOrcBJL62dkVI6Hk1X5TJnML","button":{"title":"Open with Ohara","action":{"type":"launch_frame","name":"Farcaster Daily Mind","url":"https://discuss-lucky-940.app.ohara.ai","splashImageUrl":"https://usdozf7pplhxfvrl.public.blob.vercel-storage.com/farcaster/splash_images/splash_image1.svg","splashBackgroundColor":"#ffffff"}}}
        ) }
    };
