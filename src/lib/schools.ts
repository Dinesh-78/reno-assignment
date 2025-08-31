import { School, SchoolFormData } from '@/types/school';
import { promises as fs } from 'fs';
import path from 'path';

// Simple in-memory storage for demo (in production, use a real database)
let schools: School[] = [];

// Ensure directories exist
export async function ensureDirectories() {
  const schoolImagesDir = path.join(process.cwd(), 'public', 'schoolImages');
  
  try {
    await fs.access(schoolImagesDir);
  } catch {
    await fs.mkdir(schoolImagesDir, { recursive: true });
  }
}

// Generate unique ID
function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// Save school data
export async function saveSchool(schoolData: SchoolFormData, imageFile?: File): Promise<School> {
  await ensureDirectories();
  
  const id = generateId();
  let imagePath: string | undefined;
  
  // Handle image upload if provided
  if (imageFile) {
    const fileExtension = path.extname(imageFile.name);
    const fileName = `${id}${fileExtension}`;
    const filePath = path.join(process.cwd(), 'public', 'schoolImages', fileName);
    
    // Convert File to Buffer
    const arrayBuffer = await imageFile.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    
    // Save file
    await fs.writeFile(filePath, buffer);
    imagePath = `/schoolImages/${fileName}`;
  }
  
  const school: School = {
    id,
    ...schoolData,
    imagePath,
    createdAt: new Date(),
    updatedAt: new Date()
  };
  
  // Remove image from school data as it's now saved
  delete (school as any).image;
  
  schools.push(school);
  return school;
}

// Get all schools
export async function getSchools(): Promise<School[]> {
  return schools;
}

// Get school by ID
export async function getSchoolById(id: string): Promise<School | null> {
  return schools.find(school => school.id === id) || null;
}
