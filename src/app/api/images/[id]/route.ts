import { NextRequest, NextResponse } from 'next/server';
import { getDb } from '@/lib/mongodb';
import fs from 'fs';
import path from 'path';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const fileName = params.id;
  if (!fileName) {
    return new NextResponse('Not found', { status: 404 });
  }

  // 1. Check local public/uploads if accessible
  try {
    const localPath = path.join(process.cwd(), 'public', 'uploads', fileName);
    if (fs.existsSync(localPath)) {
      const buffer = fs.readFileSync(localPath);
      const ext = path.extname(fileName).toLowerCase();
      const mimeTypes: Record<string, string> = {
        '.jpg': 'image/jpeg',
        '.jpeg': 'image/jpeg',
        '.png': 'image/png',
        '.webp': 'image/webp',
        '.svg': 'image/svg+xml',
        '.gif': 'image/gif',
      };
      const contentType = mimeTypes[ext] || 'image/png';
      return new NextResponse(buffer, {
        headers: {
          'Content-Type': contentType,
          'Cache-Control': 'public, max-age=31536000, immutable',
        },
      });
    }
  } catch (e) {
    // Ignore and proceed to Mongo
  }

  // 2. Fetch from MongoDB 'uploads' collection
  try {
    const db = await getDb();
    const doc = await db.collection('uploads').findOne({ _id: fileName as any });
    if (doc && doc.data) {
      const buffer = Buffer.from(doc.data, 'base64');
      return new NextResponse(buffer, {
        headers: {
          'Content-Type': doc.contentType || 'image/png',
          'Cache-Control': 'public, max-age=31536000, immutable',
        },
      });
    }
  } catch (err) {
    console.error('Error fetching image from MongoDB:', err);
  }

  return new NextResponse('Image not found', { status: 404 });
}
