import { z } from 'zod';

// School validation schema
export const schoolSchema = z.object({
  name: z.string()
    .min(2, 'School name must be at least 2 characters')
    .max(100, 'School name must be less than 100 characters'),
  
  email: z.string()
    .email('Please enter a valid email address'),
  
  phone: z.string()
    .min(10, 'Phone number must be at least 10 digits')
    .max(15, 'Phone number must be less than 15 digits')
    .regex(/^[\d\s\-\+\(\)]+$/, 'Please enter a valid phone number'),
  
  address: z.string()
    .min(10, 'Address must be at least 10 characters')
    .max(200, 'Address must be less than 200 characters'),
  
  city: z.string()
    .min(2, 'City name must be at least 2 characters')
    .max(50, 'City name must be less than 50 characters'),
  
  state: z.string()
    .min(2, 'State name must be at least 2 characters')
    .max(50, 'State name must be less than 50 characters'),
  
  zipCode: z.string()
    .min(5, 'ZIP code must be at least 5 characters')
    .max(10, 'ZIP code must be less than 10 characters'),
  
  website: z.string()
    .url('Please enter a valid website URL')
    .optional()
    .or(z.literal('')),
  
  description: z.string()
    .max(500, 'Description must be less than 500 characters')
    .optional(),
  
  establishedYear: z.number()
    .min(1800, 'Year must be after 1800')
    .max(new Date().getFullYear(), 'Year cannot be in the future'),
  
  studentCapacity: z.number()
    .min(1, 'Student capacity must be at least 1')
    .max(10000, 'Student capacity must be less than 10,000'),
  
  image: z.any().optional()
});

// TypeScript type inferred from schema
export type SchoolFormData = z.infer<typeof schoolSchema>;

// Type for the school data with image filename
export interface School extends Omit<SchoolFormData, 'image'> {
  id: string;
  imagePath?: string;
  createdAt: Date;
  updatedAt: Date;
}
