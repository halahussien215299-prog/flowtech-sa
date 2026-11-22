import { NextResponse } from 'next/server';
import {
  getProjectsAsync,
  getProjectsSettingsAsync,
  updateProjectsSettingsAsync,
  addProjectAsync,
  updateProjectAsync,
  deleteProjectAsync,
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
    const projects = await getProjectsAsync();
    const settings = await getProjectsSettingsAsync();
    return NextResponse.json({ success: true, data: projects, settings }, { headers: NO_CACHE_HEADERS });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to get projects' }, { status: 500, headers: NO_CACHE_HEADERS });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body.title) {
      return NextResponse.json({ success: false, error: 'اسم المشروع مطلوب' }, { status: 400, headers: NO_CACHE_HEADERS });
    }
    const created = await addProjectAsync(body);
    return NextResponse.json(
      { success: true, data: created, message: 'تمت إضافة المشروع بنجاح' },
      { headers: NO_CACHE_HEADERS }
    );
  } catch (error: any) {
    console.error('Projects POST error:', error);
    return NextResponse.json({ success: false, error: error?.message || 'Failed to add project' }, { status: 500, headers: NO_CACHE_HEADERS });
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();

    if (body.settings) {
      const updatedSettings = await updateProjectsSettingsAsync(body.settings);
      return NextResponse.json(
        {
          success: true,
          settings: updatedSettings,
          message: 'تم تحديث حالة إعدادات قسم وصفحة أعمالنا بنجاح',
        },
        { headers: NO_CACHE_HEADERS }
      );
    }

    if (body.id) {
      const updated = await updateProjectAsync(body.id, body);
      if (!updated) {
        return NextResponse.json({ success: false, error: 'المشروع غير موجود' }, { status: 404, headers: NO_CACHE_HEADERS });
      }
      return NextResponse.json(
        { success: true, data: updated, message: 'تم تحديث بيانات المشروع بنجاح' },
        { headers: NO_CACHE_HEADERS }
      );
    }

    return NextResponse.json({ success: false, error: 'بيانات غير صحيحة' }, { status: 400, headers: NO_CACHE_HEADERS });
  } catch (error: any) {
    console.error('Projects PUT error:', error);
    return NextResponse.json({ success: false, error: error?.message || 'Failed to update project' }, { status: 500, headers: NO_CACHE_HEADERS });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id) {
      return NextResponse.json({ success: false, error: 'معرف المشروع مطلوب' }, { status: 400, headers: NO_CACHE_HEADERS });
    }
    const deleted = await deleteProjectAsync(id);
    if (!deleted) {
      return NextResponse.json({ success: false, error: 'المشروع غير موجود' }, { status: 404, headers: NO_CACHE_HEADERS });
    }
    return NextResponse.json({ success: true, message: 'تم حذف المشروع بنجاح' }, { headers: NO_CACHE_HEADERS });
  } catch (error: any) {
    console.error('Projects DELETE error:', error);
    return NextResponse.json({ success: false, error: error?.message || 'Failed to delete project' }, { status: 500, headers: NO_CACHE_HEADERS });
  }
}
