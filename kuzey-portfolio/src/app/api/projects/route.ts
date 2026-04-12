import { NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

export async function GET() {
  try {
    const filePath = path.join(process.cwd(), 'src', 'data', 'projects.json');
    const fileContent = await fs.readFile(filePath, 'utf-8');
    return NextResponse.json(JSON.parse(fileContent));
  } catch (error) {
    console.error('Data Read Error:', error);
    return NextResponse.json({ error: 'Failed to read projects data' }, { status: 500 });
  }
}
export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Validate that we received an array of projects
    if (!Array.isArray(body)) {
      return NextResponse.json({ error: 'Invalid data format, expected an array of projects' }, { status: 400 });
    }

    const filePath = path.join(process.cwd(), 'src', 'data', 'projects.json');

    // Overwrite the JSON file with the new array
    await fs.writeFile(filePath, JSON.stringify(body, null, 2), 'utf-8');

    return NextResponse.json({ success: true, message: 'Projects successfully updated!' });

  } catch (error) {
    console.error('Data Write Error:', error);
    return NextResponse.json({ error: 'Failed to update projects data' }, { status: 500 });
  }
}
