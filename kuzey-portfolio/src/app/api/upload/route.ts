import { NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File | null;

    if (!file) {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    
    // Create the 'public/media' directory if it doesn't exist
    const mediaDir = path.join(process.cwd(), 'public', 'media');
    try {
      await fs.access(mediaDir);
    } catch {
      await fs.mkdir(mediaDir, { recursive: true });
    }

    // Generate a safe generic filename or use the original
    // To prevent overwriting, we append a timestamp to the original name
    const timestamp = Date.now();
    const originalName = file.name.replace(/[^a-zA-Z0-9.-]/g, '_');
    const filename = `${timestamp}-${originalName}`;
    const filePath = path.join(mediaDir, filename);

    // Write file to the public/media directory. 
    // This maintains 100% original quality, just raw byte copying.
    await fs.writeFile(filePath, buffer);

    // The public path URL that the site references
    const publicUrl = `/media/${filename}`;

    return NextResponse.json({ url: publicUrl });

  } catch (error) {
    console.error('File Upload Error:', error);
    return NextResponse.json({ error: 'Failed to upload file' }, { status: 500 });
  }
}
