import { Router } from 'express';
import { asyncHandler } from '@staypilot/shared-utils';
import { AuthController } from '../controllers/auth.controller.js';

export const authRouter: Router = Router();
const controller = new AuthController();

authRouter.post('/register', asyncHandler(controller.register.bind(controller)));
authRouter.post('/login', asyncHandler(controller.login.bind(controller)));
authRouter.post('/refresh', asyncHandler(controller.refresh.bind(controller)));
authRouter.post('/logout', asyncHandler(controller.logout.bind(controller)));
authRouter.post('/forgot-password', asyncHandler(controller.forgotPassword.bind(controller)));
authRouter.post('/reset-password', asyncHandler(controller.resetPassword.bind(controller)));
authRouter.post('/change-password', asyncHandler(controller.changePassword.bind(controller)));
authRouter.get('/me', asyncHandler(controller.me.bind(controller)));

authRouter.get('/staff', asyncHandler(controller.listStaff.bind(controller)));
authRouter.post('/staff', asyncHandler(controller.createStaff.bind(controller)));
authRouter.patch('/staff/:id', asyncHandler(controller.updateStaff.bind(controller)));
authRouter.delete('/staff/:id', asyncHandler(controller.deleteStaff.bind(controller)));
authRouter.patch('/staff/:id/status', asyncHandler(controller.updateStaffStatus.bind(controller)));
authRouter.post('/residents/account', asyncHandler(controller.createResidentUser.bind(controller)));
authRouter.get('/roles', asyncHandler(controller.listRoles.bind(controller)));

authRouter.get('/tenants', asyncHandler(controller.listTenants.bind(controller)));
authRouter.patch('/tenants/:id', asyncHandler(controller.updateTenantStatus.bind(controller)));
