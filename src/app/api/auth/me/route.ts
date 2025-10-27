import { NextRequest, NextResponse } from 'next/server';
import { createClient, Errors } from '@farcaster/quick-auth';

const client = createClient();

export async function GET(request: NextRequest): Promise<NextResponse> {
  try {
    const authorization: string | null = request.headers.get('Authorization');
    if (!authorization || !authorization.startsWith('Bearer ')) {
      return NextResponse.json({ error: 'Missing or invalid authorization header' }, { status: 401 });
    }

    const token: string | undefined = authorization.split(' ')[1];
    if (!token) {
      return NextResponse.json({ error: 'Missing token' }, { status: 401 });
    }

    const payload = await client.verifyJwt({
      token,
      domain: process.env.NEXT_PUBLIC_HOST || 'localhost:3000'
    });

    const userResponse = await fetch(
      `https://api.farcaster.xyz/v2/user?fid=${payload.sub}`,
      {
        headers: {
          'api-key': process.env.FARCASTER_API_KEY || 'NEYNAR_FROG_FM'
        }
      }
    );

    if (!userResponse.ok) {
      return NextResponse.json({
        fid: payload.sub,
        username: `user-${payload.sub}`,
        displayName: `User ${payload.sub}`
      });
    }

    const userData = await userResponse.json() as {
      result?: {
        user?: {
          fid?: number;
          username?: string;
          display_name?: string;
          displayName?: string;
          pfp_url?: string;
          pfpUrl?: string;
          profile?: {
            bio?: { text?: string };
            location?: { place_id?: string; description?: string };
          };
          bio?: string;
        };
      };
      user?: {
        fid?: number;
        username?: string;
        display_name?: string;
        displayName?: string;
        pfp_url?: string;
        pfpUrl?: string;
        bio?: string;
      };
    };
    
    const user = userData.result?.user || userData.user;

    return NextResponse.json({
      fid: user?.fid || payload.sub,
      username: user?.username,
      displayName: user?.display_name || user?.displayName,
      pfpUrl: user?.pfp_url || user?.pfpUrl,
      bio: user?.profile?.bio?.text || user?.bio,
      location: user?.profile?.location ? {
        placeId: user.profile.location.place_id,
        description: user.profile.location.description
      } : undefined
    });
  } catch (error) {
    console.error('Authentication error:', error);
    
    if (error instanceof Errors.InvalidTokenError) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
