import { NextResponse } from 'next/server';
import { getCMSContentAsync, updateCMSContentAsync } from '@/lib/store';

export async function GET() {
  try {
    const cms = await getCMSContentAsync();
    return NextResponse.json({ success: true, data: cms });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to get CMS content' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const updated = await updateCMSContentAsync(body);
    return NextResponse.json({ success: true, data: updated, message: 'تم تحديث ونشر المحتوى بنجاح' });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to update CMS content' }, { status: 500 });
  }
}
