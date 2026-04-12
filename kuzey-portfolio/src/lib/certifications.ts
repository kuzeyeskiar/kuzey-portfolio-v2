import { promises as fs } from "fs";
import path from "path";

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  image: string;
}

export async function getCertifications(): Promise<Certification[]> {
  try {
    const filePath = path.join(process.cwd(), "src", "data", "certifications.json");
    const fileContent = await fs.readFile(filePath, "utf-8");
    return JSON.parse(fileContent) as Certification[];
  } catch (error) {
    console.error("Error reading certifications:", error);
    return [];
  }
}
