import { NextRequest, NextResponse } from 'next/server';
import { getCurrentSession } from '@/actions/auth';

export async function GET(request: NextRequest) {
  try {
    const session = await getCurrentSession();
    
    if (!session) {
      return NextResponse.json({ error: 'No session' }, { status: 401 });
    }
    
    return NextResponse.json({ 
      user: session.user,
      role: session.role,
      name: session.name
    });
  } catch (error) {
    console.error('Session API error:', error);
    return NextResponse.json({ error: 'Session error' }, { status: 500 });
  }
}
