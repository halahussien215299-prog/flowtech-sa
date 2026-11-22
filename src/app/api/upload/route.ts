import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { getDb } from '@/lib/mongodb';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File | null;

    if (!file) {
      return NextResponse.json({ success: false, error: 'لم يتم تحديد أي ملف للرفع' }, { status: 400 });
    }

    // Validate file type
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

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const base64Data = buffer.toString('base64');
    const mimeType = file.type || 'image/png';

    // Unique clean filename
    const cleanExt = path.extname(file.name) || '.png';
    const timestamp = Date.now();
    const randomSuffix = Math.floor(Math.random() * 1000);
    const fileName = `img_${timestamp}_${randomSuffix}${cleanExt}`;

    let savedToDisk = false;
    try {
      const uploadDir = path.join(process.cwd(), 'public', 'uploads');
      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }
      const filePath = path.join(uploadDir, fileName);
      fs.writeFileSync(filePath, buffer);
      savedToDisk = true;
    } catch (fsErr) {
      // Graceful fallback for serverless/read-only environments like Vercel
      console.warn('Filesystem write skipped in serverless environment:', fsErr);
    }

    // Always store image into MongoDB 'uploads' collection for persistent cloud storage
    let savedToMongo = false;
    try {
      const db = await getDb();
      await db.collection('uploads').updateOne(
        { _id: fileName as any },
        {
          $set: {
            _id: fileName as any,
            fileName,
            contentType: mimeType,
            data: base64Data,
            size: file.size,
            createdAt: new Date(),
          },
        },
        { upsert: true }
      );
      savedToMongo = true;
    } catch (mongoErr) {
      console.warn('MongoDB upload write warning:', mongoErr);
    }

    let publicUrl = `/uploads/${fileName}`;
    if (savedToMongo) {
      publicUrl = `/api/images/${fileName}`;
    } else if (savedToDisk) {
      publicUrl = `/uploads/${fileName}`;
    } else {
      publicUrl = `data:${mimeType};base64,${base64Data}`;
    }

    return NextResponse.json({
      success: true,
      url: publicUrl,
      fileName,
      message: 'تم رفع الصورة وحفظها بنجاح',
    });
  } catch (error) {
    console.error('File upload error:', error);
    return NextResponse.json({ success: false, error: 'حدث خطأ أثناء حفظ الملف على الخادم' }, { status: 500 });
  }
}
