import { BedStatus, EntityStatus, Prisma, RoomStatus } from '../generated/prisma/index.js';
import { ConflictError, NotFoundError } from '@staypilot/shared-errors';
import { prisma } from '../config/database.js';

export class PropertyRepository {
  // Properties
  async listProperties(tenantId: string, search?: string, status?: EntityStatus) {
    return prisma.property.findMany({
      where: {
        tenantId,
        ...(status ? { status } : {}),
        ...(search
          ? {
              OR: [
                { name: { contains: search, mode: 'insensitive' } },
                { code: { contains: search, mode: 'insensitive' } },
                { city: { contains: search, mode: 'insensitive' } },
              ],
            }
          : {}),
      },
      include: { _count: { select: { floors: true, rooms: true, beds: true } } },
      orderBy: { createdAt: 'desc' },
    });
  }

  async getPropertyById(id: string, tenantId: string) {
    return prisma.property.findFirst({
      where: { id, tenantId },
      include: { floors: true, _count: { select: { rooms: true, beds: true } } },
    });
  }

  async createProperty(data: Prisma.PropertyUncheckedCreateInput) {
    return prisma.property.create({ data });
  }

  async updateProperty(id: string, tenantId: string, data: Prisma.PropertyUncheckedUpdateInput) {
    const existing = await prisma.property.findFirst({ where: { id, tenantId } });
    if (!existing) throw new NotFoundError('Property not found');
    return prisma.property.update({ where: { id }, data });
  }

  async deleteProperty(id: string, tenantId: string) {
    const existing = await prisma.property.findFirst({ where: { id, tenantId } });
    if (!existing) throw new NotFoundError('Property not found');
    const occupied = await prisma.bed.count({
      where: { propertyId: id, tenantId, status: BedStatus.OCCUPIED },
    });
    if (occupied > 0) throw new ConflictError('Cannot delete property with occupied beds');
    return prisma.property.delete({ where: { id } });
  }

  // Floors
  async listFloors(tenantId: string, propertyId?: string) {
    return prisma.floor.findMany({
      where: { tenantId, ...(propertyId ? { propertyId } : {}) },
      include: { property: { select: { id: true, name: true } }, _count: { select: { rooms: true } } },
      orderBy: [{ propertyId: 'asc' }, { floorNumber: 'asc' }],
    });
  }

  async createFloor(data: Prisma.FloorUncheckedCreateInput) {
    return prisma.floor.create({ data });
  }

  async updateFloor(id: string, tenantId: string, data: Prisma.FloorUncheckedUpdateInput) {
    const existing = await prisma.floor.findFirst({ where: { id, tenantId } });
    if (!existing) throw new NotFoundError('Floor not found');
    return prisma.floor.update({ where: { id }, data });
  }

  async deleteFloor(id: string, tenantId: string) {
    const existing = await prisma.floor.findFirst({ where: { id, tenantId } });
    if (!existing) throw new NotFoundError('Floor not found');
    return prisma.floor.delete({ where: { id } });
  }

  // Room Types
  async listRoomTypes(tenantId: string) {
    return prisma.roomType.findMany({
      where: { tenantId },
      orderBy: { sharingCapacity: 'asc' },
    });
  }

  async createRoomType(data: Prisma.RoomTypeUncheckedCreateInput) {
    return prisma.roomType.create({ data });
  }

  async updateRoomType(id: string, tenantId: string, data: Prisma.RoomTypeUncheckedUpdateInput) {
    const existing = await prisma.roomType.findFirst({ where: { id, tenantId } });
    if (!existing) throw new NotFoundError('Room type not found');
    return prisma.roomType.update({ where: { id }, data });
  }

  async deleteRoomType(id: string, tenantId: string) {
    const existing = await prisma.roomType.findFirst({ where: { id, tenantId } });
    if (!existing) throw new NotFoundError('Room type not found');
    return prisma.roomType.delete({ where: { id } });
  }

  // Amenities
  async listAmenities(tenantId: string) {
    return prisma.amenity.findMany({
      where: { tenantId },
      orderBy: { name: 'asc' },
    });
  }

  async createAmenity(data: Prisma.AmenityUncheckedCreateInput) {
    return prisma.amenity.create({ data });
  }

  async updateAmenity(id: string, tenantId: string, data: Prisma.AmenityUncheckedUpdateInput) {
    const existing = await prisma.amenity.findFirst({ where: { id, tenantId } });
    if (!existing) throw new NotFoundError('Amenity not found');
    return prisma.amenity.update({ where: { id }, data });
  }

  async deleteAmenity(id: string, tenantId: string) {
    const existing = await prisma.amenity.findFirst({ where: { id, tenantId } });
    if (!existing) throw new NotFoundError('Amenity not found');
    return prisma.amenity.delete({ where: { id } });
  }

  // Rooms
  async listRooms(tenantId: string, propertyId?: string, status?: RoomStatus) {
    return prisma.room.findMany({
      where: {
        tenantId,
        ...(propertyId ? { propertyId } : {}),
        ...(status ? { status } : {}),
      },
      include: {
        property: { select: { id: true, name: true } },
        floor: { select: { id: true, floorName: true, floorNumber: true } },
        roomType: { select: { id: true, name: true, sharingCapacity: true, isAc: true } },
        beds: { orderBy: { bedNumber: 'asc' } },
        roomAmenities: { include: { amenity: true } },
      },
      orderBy: [{ propertyId: 'asc' }, { roomNumber: 'asc' }],
    });
  }

  async getRoomById(id: string, tenantId: string) {
    return prisma.room.findFirst({
      where: { id, tenantId },
      include: {
        property: true,
        floor: true,
        roomType: true,
        beds: { orderBy: { bedNumber: 'asc' } },
        roomAmenities: { include: { amenity: true } },
      },
    });
  }

  async createRoomWithBeds(
    data: {
      tenantId: string;
      propertyId: string;
      floorId: string;
      roomTypeId: string;
      roomNumber: string;
      bedCapacity: number;
      defaultMonthlyRent: number;
      createdBy?: string;
    },
    amenityIds: string[] = [],
    autoCreateBeds = true,
  ) {
    return prisma.$transaction(async (tx) => {
      const room = await tx.room.create({
        data: {
          tenantId: data.tenantId,
          propertyId: data.propertyId,
          floorId: data.floorId,
          roomTypeId: data.roomTypeId,
          roomNumber: data.roomNumber,
          bedCapacity: data.bedCapacity,
          defaultMonthlyRent: data.defaultMonthlyRent,
          createdBy: data.createdBy,
        },
      });

      if (amenityIds.length > 0) {
        await tx.roomAmenity.createMany({
          data: amenityIds.map((amenityId) => ({ roomId: room.id, amenityId })),
        });
      }

      if (autoCreateBeds) {
        const bedsData = Array.from({ length: data.bedCapacity }, (_, idx) => {
          const num = String(idx + 1);
          return {
            tenantId: data.tenantId,
            propertyId: data.propertyId,
            roomId: room.id,
            bedNumber: num,
            bedCode: `${data.roomNumber}-B${num}`,
            status: BedStatus.AVAILABLE,
            createdBy: data.createdBy,
          };
        });
        await tx.bed.createMany({ data: bedsData });
      }

      return tx.room.findUnique({
        where: { id: room.id },
        include: { beds: true, floor: true, roomType: true, property: true },
      });
    });
  }

  async updateRoom(id: string, tenantId: string, data: Prisma.RoomUncheckedUpdateInput) {
    const existing = await prisma.room.findFirst({ where: { id, tenantId } });
    if (!existing) throw new NotFoundError('Room not found');
    return prisma.room.update({ where: { id }, data });
  }

  async deleteRoom(id: string, tenantId: string) {
    const existing = await prisma.room.findFirst({
      where: { id, tenantId },
      include: { beds: true },
    });
    if (!existing) throw new NotFoundError('Room not found');
    const hasOccupied = existing.beds.some((b) => b.status === BedStatus.OCCUPIED);
    if (hasOccupied) {
      throw new ConflictError('Cannot delete room while any bed is occupied');
    }
    return prisma.room.delete({ where: { id } });
  }

  // Beds
  async listBeds(tenantId: string, propertyId?: string, roomId?: string, status?: BedStatus) {
    return prisma.bed.findMany({
      where: {
        tenantId,
        ...(propertyId ? { propertyId } : {}),
        ...(roomId ? { roomId } : {}),
        ...(status ? { status } : {}),
      },
      include: {
        property: { select: { id: true, name: true } },
        room: { select: { id: true, roomNumber: true, defaultMonthlyRent: true } },
      },
      orderBy: [{ roomId: 'asc' }, { bedNumber: 'asc' }],
    });
  }

  async createBed(data: Prisma.BedUncheckedCreateInput) {
    return prisma.$transaction(async (tx) => {
      const room = await tx.room.findFirst({
        where: { id: data.roomId, tenantId: data.tenantId },
        include: { _count: { select: { beds: true } } },
      });
      if (!room) throw new NotFoundError('Room not found');
      if (room._count.beds >= room.bedCapacity) {
        throw new ConflictError('Cannot add bed beyond room capacity');
      }
      return tx.bed.create({ data });
    });
  }

  async updateBed(id: string, tenantId: string, data: Prisma.BedUncheckedUpdateInput) {
    const existing = await prisma.bed.findFirst({ where: { id, tenantId } });
    if (!existing) throw new NotFoundError('Bed not found');
    return prisma.bed.update({ where: { id }, data });
  }

  async allocateBedTransactional(
    bedId: string,
    tenantId: string,
    residentId: string,
    residentName: string,
  ) {
    return prisma.$transaction(async (tx) => {
      const bed = await tx.bed.findFirst({ where: { id: bedId, tenantId } });
      if (!bed) throw new NotFoundError('Bed not found');
      if (bed.status !== BedStatus.AVAILABLE) {
        throw new ConflictError('Selected bed is not available for allocation');
      }

      const updatedBed = await tx.bed.update({
        where: { id: bed.id },
        data: {
          status: BedStatus.OCCUPIED,
          assignedResidentId: residentId,
          assignedResidentName: residentName,
        },
      });

      await this.recomputeRoomStatus(tx, bed.roomId);
      return updatedBed;
    });
  }

  async releaseBedTransactional(bedId: string, tenantId: string) {
    return prisma.$transaction(async (tx) => {
      const bed = await tx.bed.findFirst({ where: { id: bedId, tenantId } });
      if (!bed) throw new NotFoundError('Bed not found');

      const updatedBed = await tx.bed.update({
        where: { id: bed.id },
        data: {
          status: BedStatus.AVAILABLE,
          assignedResidentId: null,
          assignedResidentName: null,
        },
      });

      await this.recomputeRoomStatus(tx, bed.roomId);
      return updatedBed;
    });
  }

  private async recomputeRoomStatus(tx: Prisma.TransactionClient, roomId: string) {
    const room = await tx.room.findUnique({
      where: { id: roomId },
      include: { beds: true },
    });
    if (!room || room.status === RoomStatus.MAINTENANCE || room.status === RoomStatus.INACTIVE) {
      return;
    }
    const activeBeds = room.beds.filter(
      (b) => b.status === BedStatus.AVAILABLE || b.status === BedStatus.OCCUPIED,
    );
    const occupiedCount = activeBeds.filter((b) => b.status === BedStatus.OCCUPIED).length;

    let nextStatus: RoomStatus = RoomStatus.AVAILABLE;
    if (occupiedCount > 0 && occupiedCount < activeBeds.length) {
      nextStatus = RoomStatus.PARTIALLY_OCCUPIED;
    } else if (activeBeds.length > 0 && occupiedCount === activeBeds.length) {
      nextStatus = RoomStatus.FULLY_OCCUPIED;
    }

    await tx.room.update({
      where: { id: roomId },
      data: { status: nextStatus },
    });
  }

  async getOccupancySummary(tenantId: string, propertyId?: string) {
    const [totalProperties, totalRooms, beds] = await Promise.all([
      prisma.property.count({ where: { tenantId, status: EntityStatus.ACTIVE } }),
      prisma.room.count({
        where: { tenantId, ...(propertyId ? { propertyId } : {}) },
      }),
      prisma.bed.findMany({
        where: { tenantId, ...(propertyId ? { propertyId } : {}) },
        select: { status: true },
      }),
    ]);

    const totalBeds = beds.length;
    const occupiedBeds = beds.filter((b) => b.status === BedStatus.OCCUPIED).length;
    const availableBeds = beds.filter((b) => b.status === BedStatus.AVAILABLE).length;

    return {
      totalProperties,
      totalRooms,
      totalBeds,
      occupiedBeds,
      availableBeds,
      occupancyPercentage: totalBeds > 0 ? Math.round((occupiedBeds / totalBeds) * 100) : 0,
    };
  }
}
