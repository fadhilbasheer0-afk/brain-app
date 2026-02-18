import { NextRequest, NextResponse } from 'next/server';
import { logoutAction } from '@/actions/auth';

export async function POST(request: NextRequest) {
  try {
    // This will handle the server-side logout
    await logoutAction();
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Logout API error:', error);
    return NextResponse.json({ error: 'Logout failed' }, { status: 500 });
  }
}
