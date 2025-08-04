import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  console.log('🛡️ Middleware called for:', request.nextUrl.pathname);

  // For now, allow all admin routes (client-side auth will handle protection)
  if (request.nextUrl.pathname.startsWith('/admin')) {
    console.log('🔓 Allowing access to admin route');
    return NextResponse.next()
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/admin/:path*',
    '/api/admin/:path*'
  ]
} 