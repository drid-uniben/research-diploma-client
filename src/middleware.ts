import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Allowed paths
  const allowedPaths = ['/', '/about-course', '/pricing', '/waitlist'];

  // Check for static files, API routes, and other assets
  if (
    pathname.startsWith('/_next/') ||
    pathname.startsWith('/api/') ||
    pathname.startsWith('/static/') ||
    /\.(.*)$/.test(pathname)
  ) {
    return NextResponse.next();
  }

  // Check if the path is allowed
  if (allowedPaths.includes(pathname)) {
    return NextResponse.next();
  }

  // Redirect to waitlist page if not allowed
  const url = request.nextUrl.clone();
  url.pathname = '/waitlist';
  return NextResponse.redirect(url);
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
