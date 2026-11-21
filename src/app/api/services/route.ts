import { NextResponse } from 'next/server';
import {
  getServicesAsync,
  addServiceAsync,
  updateServiceAsync,
  deleteServiceAsync,
  saveServicesAsync,
} from '@/lib/store';

export async function GET() {
  try {
    const services = await getServicesAsync();
    return NextResponse.json({ success: true, data: services });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to get services' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body.title) {
      return NextResponse.json({ success: false, error: 'عنوان الخدمة مطلوب' }, { status: 400 });
    }
    const created = await addServiceAsync(body);
    return NextResponse.json({ success: true, data: created, message: 'تمت إضافة الخدمة بنجاح' });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to add service' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    if (Array.isArray(body)) {
      // Batch save
      const saved = await saveServicesAsync(body);
      return NextResponse.json({ success: true, data: saved, message: 'تم حفظ ترتيب الخدمات بنجاح' });
    }
    if (!body.id) {
      return NextResponse.json({ success: false, error: 'معرف الخدمة مطلوب' }, { status: 400 });
    }
    const updated = await updateServiceAsync(body.id, body);
    if (!updated) {
      return NextResponse.json({ success: false, error: 'الخدمة غير موجودة' }, { status: 404 });
    }
    return NextResponse.json({ success: true, data: updated, message: 'تم تحديث بيانات الخدمة بنجاح' });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to update service' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id) {
      return NextResponse.json({ success: false, error: 'معرف الخدمة مطلوب' }, { status: 400 });
    }
    const deleted = await deleteServiceAsync(id);
    if (!deleted) {
      return NextResponse.json({ success: false, error: 'الخدمة غير موجودة' }, { status: 404 });
    }
    return NextResponse.json({ success: true, message: 'تم حذف الخدمة بنجاح' });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to delete service' }, { status: 500 });
  }
}
