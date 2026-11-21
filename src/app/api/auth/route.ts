import { NextRequest, NextResponse } from 'next/server';
import { getAdminUserAsync } from '@/lib/store';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, password } = body;

    // Default credential validation
    if (email === 'admin@flowtech.sa' && (password === 'admin123' || password === 'admin' || password === 'flowtech2026')) {
      const user = await getAdminUserAsync();
      const response = NextResponse.json({
        success: true,
        user,
        message: 'تم تسجيل الدخول بنجاح'
      });
      response.cookies.set('flowtech_session', 'authenticated_admin', {
        httpOnly: true,
        path: '/',
        maxAge: 60 * 60 * 24 * 7 // 7 days
      });
      return response;
    }

    return NextResponse.json(
      { success: false, error: 'بيانات الدخول غير صحيحة. يرجى استخدام البريد: admin@flowtech.sa وكلمة المرور: admin123' },
      { status: 401 }
    );
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Auth failed' }, { status: 500 });
  }
}

export async function DELETE() {
  const response = NextResponse.json({ success: true, message: 'تم تسجيل الخروج بنجاح' });
  response.cookies.delete('flowtech_session');
  return response;
}

export async function GET(req: NextRequest) {
  const cookie = req.cookies.get('flowtech_session');
  if (cookie?.value === 'authenticated_admin') {
    const user = await getAdminUserAsync();
    return NextResponse.json({ success: true, user, authenticated: true });
  }
  return NextResponse.json({ success: false, authenticated: false }, { status: 401 });
}
