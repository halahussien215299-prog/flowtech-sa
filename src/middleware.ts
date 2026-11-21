import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const sessionCookie = request.cookies.get('flowtech_session')?.value;
  const isAuthenticated = sessionCookie === 'authenticated_admin';

  // 1. Protect Admin Pages
  if (pathname.startsWith('/admin') && pathname !== '/admin/login') {
    if (!isAuthenticated) {
      const loginUrl = new URL('/admin/login', request.url);
      loginUrl.searchParams.set('from', pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  // 2. Redirect logged-in user away from /admin/login
  if (pathname === '/admin/login' && isAuthenticated) {
    return NextResponse.redirect(new URL('/admin/dashboard', request.url));
  }

  // 3. Protect mutating API endpoints (POST, PUT, PATCH, DELETE)
  if (pathname.startsWith('/api/')) {
    const isPublicAuth = pathname === '/api/auth';
    const isPublicBooking = pathname === '/api/requests' && request.method === 'POST';

    if (!isPublicAuth && !isPublicBooking) {
      if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(request.method)) {
        if (!isAuthenticated) {
          return NextResponse.json(
            { success: false, error: 'غير مصرح: يجب تسجيل الدخول للقيام بهذه العملية' },
            { status: 401 }
          );
        }
      }

      // Also protect sensitive GET endpoints: /api/requests (leads list), /api/profile
      if (['/api/requests', '/api/profile'].includes(pathname) && request.method === 'GET') {
        if (!isAuthenticated) {
          return NextResponse.json(
            { success: false, error: 'غير مصرح: يجب تسجيل الدخول للوصول إلى هذه البيانات' },
            { status: 401 }
          );
        }
      }
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/api/:path*'],
};
