import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

const DATA_FILE_PATH = path.join(process.cwd(), "src", "data", "certifications.json");

export async function GET() {
  try {
    const fileContent = await fs.readFile(DATA_FILE_PATH, "utf-8");
    const certs = JSON.parse(fileContent);
    return NextResponse.json(certs);
  } catch (error) {
    console.error("Error reading certifications data:", error);
    return NextResponse.json({ error: "Failed to read certifications data." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const newCerts = await request.json();
    await fs.writeFile(DATA_FILE_PATH, JSON.stringify(newCerts, null, 2), "utf-8");
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error writing certifications data:", error);
    return NextResponse.json({ error: "Failed to update certifications data." }, { status: 500 });
  }
}
