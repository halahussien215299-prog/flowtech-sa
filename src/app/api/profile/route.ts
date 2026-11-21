import { NextRequest, NextResponse } from 'next/server';
import { getAdminUserAsync, updateAdminUserAsync } from '@/lib/store';

export async function GET() {
  const user = await getAdminUserAsync();
  return NextResponse.json({ success: true, data: user });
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
    return NextResponse.json({ success: true, data: updated, message: 'تم تحديث بيانات الملف الشخصي بنجاح' });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to update profile' }, { status: 500 });
  }
}
