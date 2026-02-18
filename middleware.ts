import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { cookies } from 'next/headers'

// Public paths that don't require authentication
const publicPaths = ['/login', '/']

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Skip middleware for public paths
  if (publicPaths.includes(pathname)) {
    return NextResponse.next()
  }

  // Check for session cookies
  const cookieStore = await cookies()
  const userId = cookieStore.get('session_user_id')?.value
  const userRole = cookieStore.get('session_role')?.value

  // If no session, redirect to login
  if (!userId || !userRole) {
    const loginUrl = new URL('/login', request.url)
    loginUrl.searchParams.set('redirect', pathname)
    return NextResponse.redirect(loginUrl)
  }

  // Check if user is trying to access wrong role-based pages
  if (pathname.startsWith('/student') && userRole !== 'student') {
    const loginUrl = new URL('/login', request.url)
    loginUrl.searchParams.set('error', 'access_denied')
    return NextResponse.redirect(loginUrl)
  }

  if (pathname.startsWith('/teacher') && userRole !== 'teacher') {
    const loginUrl = new URL('/login', request.url)
    loginUrl.searchParams.set('error', 'access_denied')
    return NextResponse.redirect(loginUrl)
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public (public files)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|public).*)',
  ],
}
