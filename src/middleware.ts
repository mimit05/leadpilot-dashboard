import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const password = process.env.DASHBOARD_PASSWORD
  const isLoggedIn = request.cookies.get('dashboard_auth')?.value === password

  // Public paths that don't need auth
  const isPublic = request.nextUrl.pathname === '/login'

  if (!isLoggedIn && !isPublic) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  if (isLoggedIn && isPublic) {
    return NextResponse.redirect(new URL('/', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}