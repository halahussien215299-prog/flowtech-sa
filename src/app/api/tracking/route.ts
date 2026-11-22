import { NextResponse } from 'next/server';
import { getTrackingSettingsAsync, updateTrackingSettingsAsync } from '@/lib/store';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const NO_CACHE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
  Pragma: 'no-cache',
  Expires: '0',
};

export async function GET() {
  try {
    const tracking = await getTrackingSettingsAsync();
    return NextResponse.json({ success: true, data: tracking }, { headers: NO_CACHE_HEADERS });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to get tracking settings' }, { status: 500, headers: NO_CACHE_HEADERS });
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const updated = await updateTrackingSettingsAsync(body);
    return NextResponse.json(
      { success: true, data: updated, message: 'تم حفظ إعدادات البكسل والتتبع بنجاح' },
      { headers: NO_CACHE_HEADERS }
    );
  } catch (error: any) {
    console.error('Tracking PUT error:', error);
    return NextResponse.json(
      { success: false, error: error?.message || 'Failed to update tracking settings' },
      { status: 500, headers: NO_CACHE_HEADERS }
    );
  }
}
