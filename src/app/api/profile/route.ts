import { NextRequest, NextResponse } from 'next/server';
import { getAdminUserAsync, updateAdminUserAsync } from '@/lib/store';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const NO_CACHE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
  Pragma: 'no-cache',
  Expires: '0',
};

export async function GET() {
  const user = await getAdminUserAsync();
  return NextResponse.json({ success: true, data: user }, { headers: NO_CACHE_HEADERS });
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const updated = await updateAdminUserAsync({
      name: body.name,
      phone: body.phone,
      email: body.email,
      jobTitle: body.jobTitle
    });
    return NextResponse.json(
      { success: true, data: updated, message: 'تم تحديث بيانات الملف الشخصي بنجاح' },
      { headers: NO_CACHE_HEADERS }
    );
  } catch (error: any) {
    console.error('Profile PUT error:', error);
    return NextResponse.json(
      { success: false, error: error?.message || 'Failed to update profile' },
      { status: 500, headers: NO_CACHE_HEADERS }
    );
  }
}
