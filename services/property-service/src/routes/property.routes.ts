import { Router } from 'express';
import { asyncHandler } from '@staypilot/shared-utils';
import { PropertyController } from '../controllers/property.controller.js';

export const propertyRouter: Router = Router();
const controller = new PropertyController();

// Properties
propertyRouter.get('/api/v1/properties', asyncHandler(controller.listProperties.bind(controller)));
propertyRouter.post('/api/v1/properties', asyncHandler(controller.createProperty.bind(controller)));
propertyRouter.get('/api/v1/properties/:id', asyncHandler(controller.getProperty.bind(controller)));
propertyRouter.patch('/api/v1/properties/:id', asyncHandler(controller.updateProperty.bind(controller)));
propertyRouter.delete('/api/v1/properties/:id', asyncHandler(controller.deleteProperty.bind(controller)));

// Floors
propertyRouter.get('/api/v1/floors', asyncHandler(controller.listFloors.bind(controller)));
propertyRouter.post('/api/v1/floors', asyncHandler(controller.createFloor.bind(controller)));
propertyRouter.patch('/api/v1/floors/:id', asyncHandler(controller.updateFloor.bind(controller)));
propertyRouter.delete('/api/v1/floors/:id', asyncHandler(controller.deleteFloor.bind(controller)));

// Room Types
propertyRouter.get('/api/v1/room-types', asyncHandler(controller.listRoomTypes.bind(controller)));
propertyRouter.post('/api/v1/room-types', asyncHandler(controller.createRoomType.bind(controller)));
propertyRouter.patch('/api/v1/room-types/:id', asyncHandler(controller.updateRoomType.bind(controller)));
propertyRouter.delete('/api/v1/room-types/:id', asyncHandler(controller.deleteRoomType.bind(controller)));

// Amenities
propertyRouter.get('/api/v1/amenities', asyncHandler(controller.listAmenities.bind(controller)));
propertyRouter.post('/api/v1/amenities', asyncHandler(controller.createAmenity.bind(controller)));
propertyRouter.patch('/api/v1/amenities/:id', asyncHandler(controller.updateAmenity.bind(controller)));
propertyRouter.delete('/api/v1/amenities/:id', asyncHandler(controller.deleteAmenity.bind(controller)));

// Rooms & Availability
propertyRouter.get('/api/v1/rooms/availability', asyncHandler(controller.getRoomAvailability.bind(controller)));
propertyRouter.get('/api/v1/rooms', asyncHandler(controller.listRooms.bind(controller)));
propertyRouter.post('/api/v1/rooms', asyncHandler(controller.createRoom.bind(controller)));
propertyRouter.get('/api/v1/rooms/:id', asyncHandler(controller.getRoom.bind(controller)));
propertyRouter.patch('/api/v1/rooms/:id', asyncHandler(controller.updateRoom.bind(controller)));
propertyRouter.delete('/api/v1/rooms/:id', asyncHandler(controller.deleteRoom.bind(controller)));

// Beds
propertyRouter.get('/api/v1/beds', asyncHandler(controller.listBeds.bind(controller)));
propertyRouter.post('/api/v1/beds', asyncHandler(controller.createBed.bind(controller)));
propertyRouter.patch('/api/v1/beds/:id', asyncHandler(controller.updateBed.bind(controller)));
propertyRouter.post('/api/v1/beds/:id/allocate', asyncHandler(controller.allocateBed.bind(controller)));
propertyRouter.post('/api/v1/beds/:id/release', asyncHandler(controller.releaseBed.bind(controller)));
