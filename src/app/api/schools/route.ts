import { NextRequest, NextResponse } from 'next/server';
import { schoolSchema } from '@/types/school';
import { saveSchool, getSchools } from '@/lib/schools';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    
    // Extract form fields
    const data = {
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      phone: formData.get('phone') as string,
      address: formData.get('address') as string,
      city: formData.get('city') as string,
      state: formData.get('state') as string,
      zipCode: formData.get('zipCode') as string,
      website: formData.get('website') as string || '',
      description: formData.get('description') as string || '',
      establishedYear: parseInt(formData.get('establishedYear') as string),
      studentCapacity: parseInt(formData.get('studentCapacity') as string),
    };
    
    // Get image file if provided
    const imageFile = formData.get('image') as File | null;
    
    // Validate the data
    const validatedData = schoolSchema.parse({
      ...data,
      image: imageFile
    });
    
    // Save school
    const school = await saveSchool(validatedData, imageFile || undefined);
    
    return NextResponse.json({ 
      success: true, 
      message: 'School added successfully!',
      school 
    }, { status: 201 });
    
  } catch (error) {
    console.error('Error adding school:', error);
    
    if (error instanceof Error && 'issues' in error) {
      // Zod validation error
      return NextResponse.json({ 
        success: false, 
        message: 'Validation failed',
        errors: error.issues 
      }, { status: 400 });
    }
    
    return NextResponse.json({ 
      success: false, 
      message: 'Failed to add school. Please try again.' 
    }, { status: 500 });
  }
}

export async function GET() {
  try {
    const schools = await getSchools();
    return NextResponse.json({ 
      success: true, 
      schools 
    });
  } catch (error) {
    console.error('Error fetching schools:', error);
    return NextResponse.json({ 
      success: false, 
      message: 'Failed to fetch schools' 
    }, { status: 500 });
  }
}
