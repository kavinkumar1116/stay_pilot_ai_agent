import { z } from 'zod';

export const createPropertySchema = z.object({
  name: z.string().min(2).max(150),
  code: z.string().min(2).max(30).optional(),
  ownerName: z.string().max(100).optional(),
  contactNumber: z.string().max(20).optional(),
  email: z.string().email().optional().or(z.literal('')),
  address: z.string().min(3).max(300),
  city: z.string().min(2).max(100),
  state: z.string().min(2).max(100),
  pinCode: z.string().min(4).max(12),
  propertyType: z.enum(['MENS', 'WOMENS', 'COLIVING']).default('COLIVING'),
  totalFloors: z.coerce.number().int().min(1).max(100).default(1),
});

export const updatePropertySchema = createPropertySchema.partial().extend({
  status: z.enum(['ACTIVE', 'INACTIVE']).optional(),
});

export const createFloorSchema = z.object({
  propertyId: z.string().uuid(),
  floorNumber: z.coerce.number().int().min(0).max(100),
  floorName: z.string().min(1).max(100),
  description: z.string().max(300).optional(),
});

export const updateFloorSchema = createFloorSchema.partial().extend({
  status: z.enum(['ACTIVE', 'INACTIVE']).optional(),
});

export const createRoomTypeSchema = z.object({
  name: z.string().min(2).max(100),
  sharingCapacity: z.coerce.number().int().min(1).max(20),
  isAc: z.boolean().default(false),
  description: z.string().max(300).optional(),
});

export const updateRoomTypeSchema = createRoomTypeSchema.partial().extend({
  status: z.enum(['ACTIVE', 'INACTIVE']).optional(),
});

export const createAmenitySchema = z.object({
  name: z.string().min(2).max(100),
  description: z.string().max(300).optional(),
});

export const updateAmenitySchema = createAmenitySchema.partial().extend({
  status: z.enum(['ACTIVE', 'INACTIVE']).optional(),
});

export const createRoomSchema = z.object({
  propertyId: z.string().uuid(),
  floorId: z.string().uuid(),
  roomTypeId: z.string().uuid(),
  roomNumber: z.string().min(1).max(30),
  bedCapacity: z.coerce.number().int().min(1).max(20),
  defaultMonthlyRent: z.coerce.number().positive(),
  amenityIds: z.array(z.string().uuid()).optional(),
  autoCreateBeds: z.boolean().default(true),
});

export const updateRoomSchema = z.object({
  propertyId: z.string().uuid().optional(),
  floorId: z.string().uuid().optional(),
  roomTypeId: z.string().uuid().optional(),
  roomNumber: z.string().min(1).max(30).optional(),
  bedCapacity: z.coerce.number().int().min(1).max(20).optional(),
  defaultMonthlyRent: z.coerce.number().positive().optional(),
  status: z.enum(['AVAILABLE', 'PARTIALLY_OCCUPIED', 'FULLY_OCCUPIED', 'MAINTENANCE', 'INACTIVE']).optional(),
  amenityIds: z.array(z.string().uuid()).optional(),
});

export const createBedSchema = z.object({
  propertyId: z.string().uuid(),
  roomId: z.string().uuid(),
  bedNumber: z.string().min(1).max(20),
  bedCode: z.string().min(1).max(40).optional(),
});

export const updateBedSchema = z.object({
  status: z.enum(['AVAILABLE', 'OCCUPIED', 'MAINTENANCE', 'INACTIVE']).optional(),
  assignedResidentId: z.string().uuid().nullable().optional(),
  assignedResidentName: z.string().nullable().optional(),
});

export const allocateBedInternalSchema = z.object({
  residentId: z.string().uuid(),
  residentName: z.string().min(1),
});
