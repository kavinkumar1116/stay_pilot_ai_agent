import { describe, it, expect } from 'vitest';
import { createRoomSchema, createPropertySchema } from '../../src/validators/property.validator.js';

describe('Property & Room Validation', () => {
  it('validates property creation payload', () => {
    const res = createPropertySchema.safeParse({
      name: 'Sunrise PG',
      code: 'SUN-01',
      ownerName: 'Rajesh',
      contactNumber: '9876543210',
      address: '12 MG Road',
      city: 'Bengaluru',
      state: 'Karnataka',
      pinCode: '560001',
    });
    expect(res.success).toBe(true);
  });

  it('rejects room with zero bed capacity', () => {
    const res = createRoomSchema.safeParse({
      propertyId: '550e8400-e29b-41d4-a716-446655440000',
      floorId: '550e8400-e29b-41d4-a716-446655440001',
      roomTypeId: '550e8400-e29b-41d4-a716-446655440002',
      roomNumber: '101',
      bedCapacity: 0,
      defaultMonthlyRent: 8000,
    });
    expect(res.success).toBe(false);
  });
});
