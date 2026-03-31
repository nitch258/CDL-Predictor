import { NextResponse } from 'next/server';
import { syncLiquipediaData } from '@/lib/liquipedia';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  try {
    // Validate request header to secure this endpoint from public abuse.
    // Use Vercel CRON_SECRET or a custom auth token.
    const authHeader = request.headers.get('authorization');
    if (process.env.CRON_SECRET && authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
      // Return 401 Unauthorized if token doesn't match
      // For local development or initial testing without CRON_SECRET set, we bypass.
      if (process.env.NODE_ENV === 'production') {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      }
    }

    const result = await syncLiquipediaData();

    return NextResponse.json({ 
      success: true, 
      message: 'Liquipedia Data Sync completed', 
      processed: result.processed 
    });
  } catch (error: any) {
    console.error('Data Sync Error:', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
