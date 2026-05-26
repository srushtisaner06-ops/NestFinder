import { Response, NextFunction } from 'express';
import { z } from 'zod';
import { bookingService } from '../services/booking.service';
import { sendSuccess } from '../utils/apiResponse';
import { AuthRequest } from '../middleware/auth';
import { paramId } from '../utils/params';

const createSchema = z.object({
  propertyId: z.string(),
  visitDate: z.string(),
  visitTime: z.string(),
  notes: z.string().optional(),
});

export class BookingController {
  async list(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const bookings = await bookingService.listForUser(req.user!.id, req.user!.role);
      sendSuccess(res, bookings);
    } catch (e) {
      next(e);
    }
  }

  async create(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const input = createSchema.parse(req.body);
      const booking = await bookingService.create(req.user!.id, input);
      sendSuccess(res, booking, 201);
    } catch (e) {
      next(e);
    }
  }

  async cancel(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const booking = await bookingService.cancel(paramId(req.params.id), req.user!.id);
      sendSuccess(res, booking);
    } catch (e) {
      next(e);
    }
  }
}

export const bookingController = new BookingController();
