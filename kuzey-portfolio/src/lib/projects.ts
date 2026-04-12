export interface Project {
  id: string;
  slug: string;
  title: string;
  category: string;
  
  // Grid Video (The short looping video shown on the homepage)
  // Example usage: "/work/aurora-grid.mp4" (assuming you put it in public/work/ folder)
  gridVideo: string; 

  // Optional Vimeo URL for high-quality embedding
  vimeoUrl?: string;

  // --- Project Detail Page Info ---
  
  // Hero Video (The large video spanning the top of the detail page)
  heroVideo: string;

  // Metadata
  role: string;
  tools: string;
  client: string;
  
  // Content Text
  conceptText: string;
  
  // Media Gallery (Images or looping MP4s for the detail page grid)
  media: {
    type: "image" | "video";
    src: string;
    span?: boolean; // If true, it spans 2 columns in the grid
  }[];
}

import { promises as fs } from "fs";
import path from "path";

export async function getProjects(): Promise<Project[]> {
  try {
    const filePath = path.join(process.cwd(), "src", "data", "projects.json");
    const fileContent = await fs.readFile(filePath, "utf-8");
    return JSON.parse(fileContent) as Project[];
  } catch (error) {
    console.error("Error reading projects:", error);
    return [];
  }
}

export async function getProjectBySlug(slug: string): Promise<Project | undefined> {
  const decodedUrl = decodeURIComponent(slug);
  const projects = await getProjects();
  return projects.find((p) => p.slug === decodedUrl || p.slug === slug);
}
