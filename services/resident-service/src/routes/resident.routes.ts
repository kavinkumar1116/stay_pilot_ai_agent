import { Router } from 'express';
import { asyncHandler } from '@staypilot/shared-utils';
import { ResidentController } from '../controllers/resident.controller.js';

export const residentRouter: Router = Router();
const controller = new ResidentController();

residentRouter.get('/api/v1/residents/me', asyncHandler(controller.getMyProfile.bind(controller)));
residentRouter.get('/api/v1/residents', asyncHandler(controller.listResidents.bind(controller)));
residentRouter.post('/api/v1/residents', asyncHandler(controller.createResident.bind(controller)));
residentRouter.get('/api/v1/residents/:id', asyncHandler(controller.getResident.bind(controller)));
residentRouter.patch('/api/v1/residents/:id', asyncHandler(controller.updateResident.bind(controller)));
residentRouter.post('/api/v1/residents/:id/admit', asyncHandler(controller.allocateOrAdmit.bind(controller)));
residentRouter.post('/api/v1/residents/:id/allocate', asyncHandler(controller.allocateOrAdmit.bind(controller)));
residentRouter.post('/api/v1/residents/:id/transfer', asyncHandler(controller.allocateOrAdmit.bind(controller)));
residentRouter.post('/api/v1/residents/:id/checkout', asyncHandler(controller.checkout.bind(controller)));
