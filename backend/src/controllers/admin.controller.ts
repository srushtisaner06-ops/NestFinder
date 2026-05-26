import { Response, NextFunction } from 'express';
import { z } from 'zod';
import { VerificationStatus } from '@nestfinder/shared';
import { propertyService } from '../services/property.service';
import { prisma } from '../config/database';
import { sendSuccess } from '../utils/apiResponse';
import { AuthRequest } from '../middleware/auth';

const verifySchema = z.object({
  propertyId: z.string(),
  status: z.nativeEnum(VerificationStatus),
  reason: z.string().optional(),
});

export class AdminController {
  async verify(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { propertyId, status, reason } = verifySchema.parse(req.body);
      const property = await propertyService.verify(propertyId, status, reason);
      sendSuccess(res, property);
    } catch (e) {
      next(e);
    }
  }

  async pending(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const page = Number(req.query.page) || 1;
      const limit = Number(req.query.limit) || 12;
      const result = await propertyService.listPending(page, limit);
      sendSuccess(res, result);
    } catch (e) {
      next(e);
    }
  }

  async stats(_req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const [totalUsers, totalProperties, pendingVerifications, totalBookings] =
        await Promise.all([
          prisma.user.count(),
          prisma.property.count(),
          prisma.property.count({ where: { verificationStatus: 'Pending' } }),
          prisma.booking.count(),
        ]);
      sendSuccess(res, {
        totalUsers,
        totalProperties,
        pendingVerifications,
        totalBookings,
      });
    } catch (e) {
      next(e);
    }
  }
}

export const adminController = new AdminController();
