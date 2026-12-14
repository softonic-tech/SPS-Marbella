import { NextResponse, type NextRequest } from 'next/server';
import { toInternalPath } from '@/lib/i18n/paths';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith('/api') ||
    pathname.startsWith('/admin') ||
    pathname.startsWith('/_next') ||
    pathname.startsWith('/assets') ||
    pathname.startsWith('/Reference') ||
    pathname.startsWith('/project-thumbs') ||
    pathname.startsWith('/uploads') ||
    pathname === '/favicon.ico' ||
    pathname === '/robots.txt' ||
    pathname === '/sitemap.xml' ||
    /\.\w{2,5}$/.test(pathname)
  ) {
    return NextResponse.next();
  }

  // Keep English URLs unprefixed — /en/... → /...
  if (pathname === '/en' || pathname.startsWith('/en/')) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.replace(/^\/en/, '') || '/';
    return NextResponse.redirect(url, 308);
  }

  const mapped = toInternalPath(pathname);
  if (!mapped) {
    return NextResponse.next();
  }

  const { locale, internalPath } = mapped;
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-locale', locale);

  if (pathname === internalPath || pathname === `${internalPath}/`) {
    return NextResponse.next({ request: { headers: requestHeaders } });
  }

  const url = request.nextUrl.clone();
  url.pathname = internalPath;
  return NextResponse.rewrite(url, { request: { headers: requestHeaders } });
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|.*\\..*).*)'],
};
