import { NextRequest, NextResponse } from 'next/server';
import { SESSION_COOKIE, verifySessionToken } from '@/lib/auth/session';
import { SITE_DOWN, SITE_DOWN_HTML } from '@/lib/siteDown';

// Always public, regardless of login state — a visitor should see it either way.
const ALWAYS_PUBLIC_PATHS = ['/', '/showcase', '/hero-video.mp4'];
// Public only while logged out — bounces back to the app once authenticated.
const LOGGED_OUT_ONLY_PATHS = ['/login'];

export async function middleware(req: NextRequest) {
  if (SITE_DOWN) {
    return new NextResponse(SITE_DOWN_HTML, {
      status: 500,
      headers: { 'content-type': 'text/html; charset=UTF-8', 'cache-control': 'no-store' },
    });
  }

  const { pathname } = req.nextUrl;

  if (
    pathname.startsWith('/api/auth/') ||
    pathname.startsWith('/_next/') ||
    pathname === '/favicon.ico' ||
    ALWAYS_PUBLIC_PATHS.some((p) => pathname === p || pathname.startsWith(`${p}/`))
  ) {
    return NextResponse.next();
  }

  const token = req.cookies.get(SESSION_COOKIE)?.value;
  const session = token ? await verifySessionToken(token) : null;

  if (LOGGED_OUT_ONLY_PATHS.includes(pathname)) {
    if (session) {
      return NextResponse.redirect(new URL('/', req.url));
    }
    return NextResponse.next();
  }

  if (!session) {
    const loginUrl = new URL('/login', req.url);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
