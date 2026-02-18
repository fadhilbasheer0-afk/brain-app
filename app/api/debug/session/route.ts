import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export async function GET() {
  const cookieStore = await cookies();
  
  const sessionData = {
    userId: cookieStore.get('session_user_id')?.value || null,
    userRole: cookieStore.get('session_role')?.value || null,
    userName: cookieStore.get('session_user_name')?.value || null,
    allCookies: Array.from(cookieStore.getAll()).map(c => ({
      name: c.name,
      value: c.value.substring(0, 20) + '...', // Truncate for security
    }))
  };
  
  return NextResponse.json(sessionData);
}
