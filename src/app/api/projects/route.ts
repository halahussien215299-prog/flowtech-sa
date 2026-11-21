import { NextResponse } from 'next/server';
import {
  getProjectsAsync,
  getProjectsSettingsAsync,
  updateProjectsSettingsAsync,
  addProjectAsync,
  updateProjectAsync,
  deleteProjectAsync,
} from '@/lib/store';

export async function GET() {
  try {
    const projects = await getProjectsAsync();
    const settings = await getProjectsSettingsAsync();
    return NextResponse.json({ success: true, data: projects, settings });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to get projects' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body.title) {
      return NextResponse.json({ success: false, error: 'اسم المشروع مطلوب' }, { status: 400 });
    }
    const created = await addProjectAsync(body);
    return NextResponse.json({ success: true, data: created, message: 'تمت إضافة المشروع بنجاح' });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to add project' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();

    // If updating master projects settings (toggle ON/OFF)
    if (body.settings) {
      const updatedSettings = await updateProjectsSettingsAsync(body.settings);
      return NextResponse.json({
        success: true,
        settings: updatedSettings,
        message: 'تم تحديث حالة إعدادات قسم وصفحة أعمالنا بنجاح',
      });
    }

    // If updating a specific project
    if (body.id) {
      const updated = await updateProjectAsync(body.id, body);
      if (!updated) {
        return NextResponse.json({ success: false, error: 'المشروع غير موجود' }, { status: 404 });
      }
      return NextResponse.json({ success: true, data: updated, message: 'تم تحديث بيانات المشروع بنجاح' });
    }

    return NextResponse.json({ success: false, error: 'بيانات غير صحيحة' }, { status: 400 });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to update project' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id) {
      return NextResponse.json({ success: false, error: 'معرف المشروع مطلوب' }, { status: 400 });
    }
    const deleted = await deleteProjectAsync(id);
    if (!deleted) {
      return NextResponse.json({ success: false, error: 'المشروع غير موجود' }, { status: 404 });
    }
    return NextResponse.json({ success: true, message: 'تم حذف المشروع بنجاح' });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to delete project' }, { status: 500 });
  }
}
