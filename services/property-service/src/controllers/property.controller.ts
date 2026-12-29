import { Request, Response } from 'express';
import { BedStatus, EntityStatus, RoomStatus } from '../generated/prisma/index.js';
import { assertRole, extractTenantContext } from '@staypilot/shared-auth';
import { UserRole } from '@staypilot/shared-types';
import { NotFoundError, ValidationError } from '@staypilot/shared-errors';
import { PropertyRepository } from '../repositories/property.repository.js';
import {
  allocateBedInternalSchema,
  createAmenitySchema,
  createBedSchema,
  createFloorSchema,
  createPropertySchema,
  createRoomSchema,
  createRoomTypeSchema,
  updateAmenitySchema,
  updateBedSchema,
  updateFloorSchema,
  updatePropertySchema,
  updateRoomSchema,
  updateRoomTypeSchema,
} from '../validators/property.validator.js';

const repo = new PropertyRepository();
const OWNER_STAFF = [UserRole.OWNER, UserRole.WARDEN, UserRole.SUPER_ADMIN];

export class PropertyController {
  // Properties
  async listProperties(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    const search = typeof req.query.search === 'string' ? req.query.search : undefined;
    const status = typeof req.query.status === 'string' ? (req.query.status as EntityStatus) : undefined;
    const data = await repo.listProperties(ctx.tenantId, search, status);
    res.json({ success: true, data });
  }

  async getProperty(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    const property = await repo.getPropertyById(String(req.params.id), ctx.tenantId);
    if (!property) throw new NotFoundError('Property not found');
    res.json({ success: true, data: property });
  }

  async createProperty(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    assertRole(ctx.role, OWNER_STAFF);
    const parsed = createPropertySchema.safeParse(req.body);
    if (!parsed.success) throw new ValidationError('Invalid property data', parsed.error.flatten());
    const autoCode =
      parsed.data.code ||
      `PG-${parsed.data.name.replace(/[^a-zA-Z0-9]/g, '').slice(0, 4).toUpperCase() || 'PROP'}-${Date.now().toString().slice(-4)}`;
    const created = await repo.createProperty({
      ...parsed.data,
      code: autoCode,
      email: parsed.data.email || null,
      tenantId: ctx.tenantId,
      createdBy: ctx.userId,
    });
    res.status(201).json({ success: true, data: created });
  }

  async updateProperty(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    assertRole(ctx.role, OWNER_STAFF);
    const parsed = updatePropertySchema.safeParse(req.body);
    if (!parsed.success) throw new ValidationError('Invalid property data', parsed.error.flatten());
    const updated = await repo.updateProperty(String(req.params.id), ctx.tenantId, {
      ...parsed.data,
      updatedBy: ctx.userId,
    });
    res.json({ success: true, data: updated });
  }

  async deleteProperty(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    assertRole(ctx.role, OWNER_STAFF);
    await repo.deleteProperty(String(req.params.id), ctx.tenantId);
    res.json({ success: true, message: 'Property deleted' });
  }

  // Floors
  async listFloors(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    const propertyId = typeof req.query.propertyId === 'string' ? req.query.propertyId : undefined;
    const data = await repo.listFloors(ctx.tenantId, propertyId);
    res.json({ success: true, data });
  }

  async createFloor(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    assertRole(ctx.role, OWNER_STAFF);
    const parsed = createFloorSchema.safeParse(req.body);
    if (!parsed.success) throw new ValidationError('Invalid floor data', parsed.error.flatten());
    const created = await repo.createFloor({
      ...parsed.data,
      tenantId: ctx.tenantId,
      createdBy: ctx.userId,
    });
    res.status(201).json({ success: true, data: created });
  }

  async updateFloor(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    assertRole(ctx.role, OWNER_STAFF);
    const parsed = updateFloorSchema.safeParse(req.body);
    if (!parsed.success) throw new ValidationError('Invalid floor data', parsed.error.flatten());
    const updated = await repo.updateFloor(String(req.params.id), ctx.tenantId, {
      ...parsed.data,
      updatedBy: ctx.userId,
    });
    res.json({ success: true, data: updated });
  }

  async deleteFloor(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    assertRole(ctx.role, OWNER_STAFF);
    await repo.deleteFloor(String(req.params.id), ctx.tenantId);
    res.json({ success: true, message: 'Floor deleted' });
  }

  // Room Types
  async listRoomTypes(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    const data = await repo.listRoomTypes(ctx.tenantId);
    res.json({ success: true, data });
  }

  async createRoomType(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    assertRole(ctx.role, OWNER_STAFF);
    const parsed = createRoomTypeSchema.safeParse(req.body);
    if (!parsed.success) throw new ValidationError('Invalid room type', parsed.error.flatten());
    const created = await repo.createRoomType({
      ...parsed.data,
      tenantId: ctx.tenantId,
      createdBy: ctx.userId,
    });
    res.status(201).json({ success: true, data: created });
  }

  async updateRoomType(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    assertRole(ctx.role, OWNER_STAFF);
    const parsed = updateRoomTypeSchema.safeParse(req.body);
    if (!parsed.success) throw new ValidationError('Invalid room type', parsed.error.flatten());
    const updated = await repo.updateRoomType(String(req.params.id), ctx.tenantId, {
      ...parsed.data,
      updatedBy: ctx.userId,
    });
    res.json({ success: true, data: updated });
  }

  async deleteRoomType(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    assertRole(ctx.role, OWNER_STAFF);
    await repo.deleteRoomType(String(req.params.id), ctx.tenantId);
    res.json({ success: true, message: 'Room type deleted' });
  }

  // Amenities
  async listAmenities(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    const data = await repo.listAmenities(ctx.tenantId);
    res.json({ success: true, data });
  }

  async createAmenity(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    assertRole(ctx.role, OWNER_STAFF);
    const parsed = createAmenitySchema.safeParse(req.body);
    if (!parsed.success) throw new ValidationError('Invalid amenity', parsed.error.flatten());
    const created = await repo.createAmenity({
      ...parsed.data,
      tenantId: ctx.tenantId,
      createdBy: ctx.userId,
    });
    res.status(201).json({ success: true, data: created });
  }

  async updateAmenity(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    assertRole(ctx.role, OWNER_STAFF);
    const parsed = updateAmenitySchema.safeParse(req.body);
    if (!parsed.success) throw new ValidationError('Invalid amenity', parsed.error.flatten());
    const updated = await repo.updateAmenity(String(req.params.id), ctx.tenantId, {
      ...parsed.data,
      updatedBy: ctx.userId,
    });
    res.json({ success: true, data: updated });
  }

  async deleteAmenity(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    assertRole(ctx.role, OWNER_STAFF);
    await repo.deleteAmenity(String(req.params.id), ctx.tenantId);
    res.json({ success: true, message: 'Amenity deleted' });
  }

  // Rooms
  async listRooms(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    const propertyId = typeof req.query.propertyId === 'string' ? req.query.propertyId : undefined;
    const status = typeof req.query.status === 'string' ? (req.query.status as RoomStatus) : undefined;
    const data = await repo.listRooms(ctx.tenantId, propertyId, status);
    res.json({ success: true, data });
  }

  async getRoom(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    const room = await repo.getRoomById(String(req.params.id), ctx.tenantId);
    if (!room) throw new NotFoundError('Room not found');
    res.json({ success: true, data: room });
  }

  async createRoom(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    assertRole(ctx.role, OWNER_STAFF);
    const parsed = createRoomSchema.safeParse(req.body);
    if (!parsed.success) throw new ValidationError('Invalid room data', parsed.error.flatten());
    const { amenityIds, autoCreateBeds, ...roomData } = parsed.data;
    const created = await repo.createRoomWithBeds(
      { ...roomData, tenantId: ctx.tenantId, createdBy: ctx.userId },
      amenityIds,
      autoCreateBeds,
    );
    res.status(201).json({ success: true, data: created });
  }

  async updateRoom(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    assertRole(ctx.role, OWNER_STAFF);
    const parsed = updateRoomSchema.safeParse(req.body);
    if (!parsed.success) throw new ValidationError('Invalid room update', parsed.error.flatten());
    const { amenityIds: _ignored, ...roomData } = parsed.data;
    const updated = await repo.updateRoom(String(req.params.id), ctx.tenantId, {
      ...roomData,
      updatedBy: ctx.userId,
    });
    res.json({ success: true, data: updated });
  }

  async deleteRoom(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    assertRole(ctx.role, OWNER_STAFF);
    await repo.deleteRoom(String(req.params.id), ctx.tenantId);
    res.json({ success: true, message: 'Room deleted' });
  }

  async getRoomAvailability(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    const propertyId = typeof req.query.propertyId === 'string' ? req.query.propertyId : undefined;
    const [rooms, summary] = await Promise.all([
      repo.listRooms(ctx.tenantId, propertyId),
      repo.getOccupancySummary(ctx.tenantId, propertyId),
    ]);
    res.json({ success: true, data: { summary, rooms } });
  }

  // Beds
  async listBeds(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    const propertyId = typeof req.query.propertyId === 'string' ? req.query.propertyId : undefined;
    const roomId = typeof req.query.roomId === 'string' ? req.query.roomId : undefined;
    const status = typeof req.query.status === 'string' ? (req.query.status as BedStatus) : undefined;
    const data = await repo.listBeds(ctx.tenantId, propertyId, roomId, status);
    res.json({ success: true, data });
  }

  async createBed(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    assertRole(ctx.role, OWNER_STAFF);
    const parsed = createBedSchema.safeParse(req.body);
    if (!parsed.success) throw new ValidationError('Invalid bed data', parsed.error.flatten());
    const created = await repo.createBed({
      ...parsed.data,
      bedCode: parsed.data.bedCode || `B-${parsed.data.bedNumber}`,
      tenantId: ctx.tenantId,
      createdBy: ctx.userId,
    });
    res.status(201).json({ success: true, data: created });
  }

  async updateBed(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    assertRole(ctx.role, OWNER_STAFF);
    const parsed = updateBedSchema.safeParse(req.body);
    if (!parsed.success) throw new ValidationError('Invalid bed update', parsed.error.flatten());
    const updated = await repo.updateBed(String(req.params.id), ctx.tenantId, {
      ...parsed.data,
      updatedBy: ctx.userId,
    });
    res.json({ success: true, data: updated });
  }

  async allocateBed(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    assertRole(ctx.role, OWNER_STAFF);
    const parsed = allocateBedInternalSchema.safeParse(req.body);
    if (!parsed.success) throw new ValidationError('Invalid allocation payload', parsed.error.flatten());
    const updated = await repo.allocateBedTransactional(
      String(req.params.id),
      ctx.tenantId,
      parsed.data.residentId,
      parsed.data.residentName,
    );
    res.json({ success: true, data: updated });
  }

  async releaseBed(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    assertRole(ctx.role, OWNER_STAFF);
    const updated = await repo.releaseBedTransactional(String(req.params.id), ctx.tenantId);
    res.json({ success: true, data: updated });
  }
}
