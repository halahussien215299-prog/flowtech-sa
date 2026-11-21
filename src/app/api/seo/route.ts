import { NextRequest, NextResponse } from 'next/server';
import { getSEOSettingsAsync, updateSEOSettingsAsync } from '@/lib/store';

export async function GET() {
  try {
    const seo = await getSEOSettingsAsync();
    return NextResponse.json({ success: true, data: seo });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to load SEO' }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const updated = await updateSEOSettingsAsync(body);
    return NextResponse.json({ success: true, data: updated, message: 'تم حفظ إعدادات الـ SEO بنجاح' });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to update SEO' }, { status: 500 });
  }
}
