import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File | null;

    if (!file) {
      return NextResponse.json({ success: false, error: 'لم يتم تحديد أي ملف للرفع' }, { status: 400 });
    }

    // Validate mime type
    const validMimes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml'];
    if (!validMimes.includes(file.type) && !file.name.match(/\.(jpg|jpeg|png|webp|gif|svg)$/i)) {
      return NextResponse.json(
        { success: false, error: 'نوع الملف غير مدعوم، يرجى رفع صورة بصيغة (JPG, PNG, WEBP, SVG)' },
        { status: 400 }
      );
    }

    // Size limit 10MB
    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json({ success: false, error: 'حجم الصورة كبير جداً، الحد الأقصى هو 10 ميجابايت' }, { status: 400 });
    }

    const uploadDir = path.join(process.cwd(), 'public', 'uploads');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Clean filename
    const cleanExt = path.extname(file.name) || '.png';
    const timestamp = Date.now();
    const randomSuffix = Math.floor(Math.random() * 1000);
    const fileName = `img_${timestamp}_${randomSuffix}${cleanExt}`;
    const filePath = path.join(uploadDir, fileName);

    fs.writeFileSync(filePath, buffer);

    const publicUrl = `/uploads/${fileName}`;

    return NextResponse.json({
      success: true,
      url: publicUrl,
      fileName,
      message: 'تم رفع الصورة بنجاح من جهازك',
    });
  } catch (error) {
    console.error('File upload error:', error);
    return NextResponse.json({ success: false, error: 'حدث خطأ أثناء حفظ الملف على الخادم' }, { status: 500 });
  }
}
