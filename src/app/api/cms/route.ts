import { NextResponse } from 'next/server';
import { getCMSContentAsync, updateCMSContentAsync } from '@/lib/store';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const NO_CACHE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
  Pragma: 'no-cache',
  Expires: '0',
};

export async function GET() {
  try {
    const cms = await getCMSContentAsync();
    return NextResponse.json({ success: true, data: cms }, { headers: NO_CACHE_HEADERS });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to get CMS content' }, { status: 500, headers: NO_CACHE_HEADERS });
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const updated = await updateCMSContentAsync(body);
    return NextResponse.json(
      { success: true, data: updated, message: 'تم تحديث ونشر المحتوى بنجاح' },
      { headers: NO_CACHE_HEADERS }
    );
  } catch (error: any) {
    console.error('CMS PUT error:', error);
    return NextResponse.json(
      { success: false, error: error?.message || 'Failed to update CMS content' },
      { status: 500, headers: NO_CACHE_HEADERS }
    );
  }
}
