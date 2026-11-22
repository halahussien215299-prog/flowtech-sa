import { NextResponse } from 'next/server';
import { getSiteSettingsAsync, updateSiteSettingsAsync } from '@/lib/store';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const NO_CACHE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
  Pragma: 'no-cache',
  Expires: '0',
};

export async function GET() {
  try {
    const settings = await getSiteSettingsAsync();
    return NextResponse.json({ success: true, data: settings }, { headers: NO_CACHE_HEADERS });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to get site settings' }, { status: 500, headers: NO_CACHE_HEADERS });
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const updated = await updateSiteSettingsAsync(body);
    return NextResponse.json(
      { success: true, data: updated, message: 'تم تحديث إعدادات الموقع والشعار بنجاح' },
      { headers: NO_CACHE_HEADERS }
    );
  } catch (error: any) {
    console.error('Settings PUT error:', error);
    return NextResponse.json(
      { success: false, error: error?.message || 'Failed to update site settings' },
      { status: 500, headers: NO_CACHE_HEADERS }
    );
  }
}
