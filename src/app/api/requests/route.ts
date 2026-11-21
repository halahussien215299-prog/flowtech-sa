import { NextRequest, NextResponse } from 'next/server';
import { getRequestsAsync, addRequestAsync, updateRequestStatusAsync } from '@/lib/store';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const status = searchParams.get('status');
    const search = searchParams.get('search')?.toLowerCase();
    
    let list = await getRequestsAsync();
    if (status && status !== 'all') {
      list = list.filter(r => r.status === status);
    }
    if (search) {
      list = list.filter(r => 
        r.facilityName.toLowerCase().includes(search) ||
        r.clientName.toLowerCase().includes(search) ||
        r.city.toLowerCase().includes(search) ||
        r.id.toLowerCase().includes(search)
      );
    }
    return NextResponse.json({ success: true, data: list });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to fetch requests' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body.facilityName || !body.clientName || !body.phone) {
      return NextResponse.json({ success: false, error: 'الرجاء ملء كافة الحقول الأساسية' }, { status: 400 });
    }
    const newReq = await addRequestAsync({
      facilityName: body.facilityName,
      clientName: body.clientName,
      company: body.company || '',
      phone: body.phone,
      email: body.email || '',
      facilityType: body.facilityType || 'منشأة تجارية عامة',
      city: body.city || 'الرياض',
      area: body.area || 'غير محدد',
      preferredDate: body.preferredDate || new Date().toISOString().split('T')[0],
      notes: body.notes || ''
    });
    return NextResponse.json({ success: true, data: newReq });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to create request' }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, status, notes } = body;
    if (!id || !status) {
      return NextResponse.json({ success: false, error: 'معرف الطلب والحالة مطلوبان' }, { status: 400 });
    }
    const updated = await updateRequestStatusAsync(id, status, notes);
    if (!updated) {
      return NextResponse.json({ success: false, error: 'الطلب غير موجود' }, { status: 404 });
    }
    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to update request' }, { status: 500 });
  }
}
