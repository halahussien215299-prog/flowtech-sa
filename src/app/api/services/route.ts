import { NextResponse } from 'next/server';
import {
  getServicesAsync,
  addServiceAsync,
  updateServiceAsync,
  deleteServiceAsync,
  saveServicesAsync,
} from '@/lib/store';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const NO_CACHE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
  Pragma: 'no-cache',
  Expires: '0',
};

export async function GET() {
  try {
    const services = await getServicesAsync();
    return NextResponse.json({ success: true, data: services }, { headers: NO_CACHE_HEADERS });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to get services' }, { status: 500, headers: NO_CACHE_HEADERS });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body.title) {
      return NextResponse.json({ success: false, error: 'عنوان الخدمة مطلوب' }, { status: 400, headers: NO_CACHE_HEADERS });
    }
    const created = await addServiceAsync(body);
    return NextResponse.json(
      { success: true, data: created, message: 'تمت إضافة الخدمة بنجاح' },
      { headers: NO_CACHE_HEADERS }
    );
  } catch (error: any) {
    console.error('Service POST error:', error);
    return NextResponse.json({ success: false, error: error?.message || 'Failed to add service' }, { status: 500, headers: NO_CACHE_HEADERS });
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    if (Array.isArray(body)) {
      const saved = await saveServicesAsync(body);
      return NextResponse.json(
        { success: true, data: saved, message: 'تم حفظ ترتيب الخدمات بنجاح' },
        { headers: NO_CACHE_HEADERS }
      );
    }
    if (!body.id) {
      return NextResponse.json({ success: false, error: 'معرف الخدمة مطلوب' }, { status: 400, headers: NO_CACHE_HEADERS });
    }
    const updated = await updateServiceAsync(body.id, body);
    if (!updated) {
      return NextResponse.json({ success: false, error: 'الخدمة غير موجودة' }, { status: 404, headers: NO_CACHE_HEADERS });
    }
    return NextResponse.json(
      { success: true, data: updated, message: 'تم تحديث بيانات الخدمة بنجاح' },
      { headers: NO_CACHE_HEADERS }
    );
  } catch (error: any) {
    console.error('Service PUT error:', error);
    return NextResponse.json({ success: false, error: error?.message || 'Failed to update service' }, { status: 500, headers: NO_CACHE_HEADERS });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id) {
      return NextResponse.json({ success: false, error: 'معرف الخدمة مطلوب' }, { status: 400, headers: NO_CACHE_HEADERS });
    }
    const deleted = await deleteServiceAsync(id);
    if (!deleted) {
      return NextResponse.json({ success: false, error: 'الخدمة غير موجودة' }, { status: 404, headers: NO_CACHE_HEADERS });
    }
    return NextResponse.json({ success: true, message: 'تم حذف الخدمة بنجاح' }, { headers: NO_CACHE_HEADERS });
  } catch (error: any) {
    console.error('Service DELETE error:', error);
    return NextResponse.json({ success: false, error: error?.message || 'Failed to delete service' }, { status: 500, headers: NO_CACHE_HEADERS });
  }
}
