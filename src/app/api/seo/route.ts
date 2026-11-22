import { NextRequest, NextResponse } from 'next/server';
import { getSEOSettingsAsync, updateSEOSettingsAsync } from '@/lib/store';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const NO_CACHE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
  Pragma: 'no-cache',
  Expires: '0',
};

export async function GET() {
  try {
    const seo = await getSEOSettingsAsync();
    return NextResponse.json({ success: true, data: seo }, { headers: NO_CACHE_HEADERS });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to load SEO' }, { status: 500, headers: NO_CACHE_HEADERS });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const updated = await updateSEOSettingsAsync(body);
    return NextResponse.json(
      { success: true, data: updated, message: 'تم حفظ إعدادات الـ SEO بنجاح' },
      { headers: NO_CACHE_HEADERS }
    );
  } catch (error: any) {
    console.error('SEO PUT error:', error);
    return NextResponse.json(
      { success: false, error: error?.message || 'Failed to update SEO' },
      { status: 500, headers: NO_CACHE_HEADERS }
    );
  }
}
