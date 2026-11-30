import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Landing page ko allow karo
  if (pathname === '/') {
    return NextResponse.next();
  }

  // Baaki sabhi pages ko homepage par redirect karo
  const url = request.nextUrl.clone();
  url.pathname = '/';
  url.search = '';

  return NextResponse.redirect(url);
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js|woff2)$).*)',
  ],
};