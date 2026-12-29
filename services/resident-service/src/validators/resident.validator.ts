import { z } from 'zod';

export const createResidentSchema = z.object({
  fullName: z.string().min(2).max(150),
  dateOfBirth: z.string().optional(),
  gender: z.string().max(20).optional(),
  mobileNumber: z.string().min(8).max(20),
  email: z.string().email().optional().or(z.literal('')),
  emergencyContactName: z.string().max(150).optional(),
  emergencyContactNumber: z.string().max(20).optional(),
  permanentAddress: z.string().min(3, 'Permanent address is required').max(400),
  occupation: z.string().min(2, 'Occupation is required').max(100),
  companyOrCollege: z.string().max(150).optional(),
  aadharDocName: z.string().min(1, 'Aadhar card document is required'),
  aadharDocData: z.string().min(1, 'Aadhar card document is required'),
  licenceDocName: z.string().min(1, 'Licence document is required'),
  licenceDocData: z.string().min(1, 'Licence document is required'),
  panDocName: z.string().min(1, 'PAN card document is required'),
  panDocData: z.string().min(1, 'PAN card document is required'),
  joiningDate: z.string().optional(),
  expectedCheckoutDate: z.string().optional(),
  notes: z.string().max(500).optional(),
  userId: z.string().uuid().optional(),
});

export const updateResidentSchema = createResidentSchema.partial().extend({
  status: z.enum(['ACTIVE', 'INACTIVE', 'CHECKED_OUT', 'PENDING_ADMISSION']).optional(),
});

export const allocateBedSchema = z.object({
  propertyId: z.string().uuid(),
  propertyName: z.string().optional(),
  floorId: z.string().uuid().optional(),
  roomId: z.string().uuid(),
  roomNumber: z.string().optional(),
  bedId: z.string().uuid(),
  bedNumber: z.string().optional(),
  monthlyRent: z.coerce.number().nonnegative(),
  securityDeposit: z.coerce.number().nonnegative().default(0),
  startDate: z.string().optional(),
  notes: z.string().max(400).optional(),
});

export const checkoutResidentSchema = z.object({
  checkoutDate: z.string().optional(),
  pendingRent: z.coerce.number().nonnegative().default(0),
  depositAmount: z.coerce.number().nonnegative().default(0),
  deductionAmount: z.coerce.number().nonnegative().default(0),
  refundAmount: z.coerce.number().nonnegative().default(0),
  remarks: z.string().max(500).optional(),
});
