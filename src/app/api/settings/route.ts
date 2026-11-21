import { NextResponse } from 'next/server';
import { getSiteSettingsAsync, updateSiteSettingsAsync } from '@/lib/store';

export async function GET() {
  try {
    const settings = await getSiteSettingsAsync();
    return NextResponse.json({ success: true, data: settings });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to get site settings' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const updated = await updateSiteSettingsAsync(body);
    return NextResponse.json({ success: true, data: updated, message: 'تم تحديث إعدادات الموقع والشعار بنجاح' });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to update site settings' }, { status: 500 });
  }
}
