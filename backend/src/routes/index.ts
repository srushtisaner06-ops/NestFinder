import { Router } from 'express';
import multer from 'multer';
import { UserRole } from '@nestfinder/shared';
import { authenticate, authorize } from '../middleware/auth';
import { authController } from '../controllers/auth.controller';
import { propertyController } from '../controllers/property.controller';
import { bookingController } from '../controllers/booking.controller';
import { adminController } from '../controllers/admin.controller';
import { aiController } from '../controllers/ai.controller';
import { favoriteService } from '../services/favorite.service';
import { paymentService } from '../services/payment.service';
import { sendSuccess } from '../utils/apiResponse';
import { AuthRequest } from '../middleware/auth';
import { z } from 'zod';
import { PaymentType } from '@nestfinder/shared';
import { paramId } from '../utils/params';

const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024 } });
const router = Router();

// Auth
router.post('/auth/register', (req, res, next) => authController.register(req, res, next));
router.post('/auth/login', (req, res, next) => authController.login(req, res, next));
router.get('/auth/me', authenticate, (req, res, next) =>
  authController.me(req as AuthRequest, res, next)
);

// Properties
router.get('/properties', (req, res, next) =>
  propertyController.list(req as AuthRequest, res, next)
);
router.get('/properties/:id', (req, res, next) =>
  propertyController.getById(req as AuthRequest, res, next)
);
router.post(
  '/properties',
  authenticate,
  authorize(UserRole.OWNER, UserRole.ADMIN),
  (req, res, next) => propertyController.create(req as AuthRequest, res, next)
);
router.patch(
  '/properties/:id',
  authenticate,
  authorize(UserRole.OWNER, UserRole.ADMIN),
  (req, res, next) => propertyController.update(req as AuthRequest, res, next)
);
router.delete(
  '/properties/:id',
  authenticate,
  authorize(UserRole.OWNER, UserRole.ADMIN),
  (req, res, next) => propertyController.delete(req as AuthRequest, res, next)
);
router.post(
  '/properties/:id/images',
  authenticate,
  authorize(UserRole.OWNER, UserRole.ADMIN),
  upload.array('images', 10),
  (req, res, next) => propertyController.uploadImages(req as AuthRequest, res, next)
);
router.get(
  '/properties/:id/agreement',
  authenticate,
  (req, res, next) => aiController.agreement(req as AuthRequest, res, next)
);

// Bookings
router.get('/bookings', authenticate, (req, res, next) =>
  bookingController.list(req as AuthRequest, res, next)
);
router.post('/bookings', authenticate, authorize(UserRole.RENTER), (req, res, next) =>
  bookingController.create(req as AuthRequest, res, next)
);
router.delete('/bookings/:id', authenticate, (req, res, next) =>
  bookingController.cancel(req as AuthRequest, res, next)
);

// Favorites
router.get('/favorites', authenticate, async (req, res, next) => {
  try {
    const data = await favoriteService.list((req as AuthRequest).user!.id);
    sendSuccess(res, data);
  } catch (e) {
    next(e);
  }
});
router.post('/favorites', authenticate, async (req, res, next) => {
  try {
    const { propertyId } = z.object({ propertyId: z.string() }).parse(req.body);
    const data = await favoriteService.add((req as AuthRequest).user!.id, propertyId);
    sendSuccess(res, data, 201);
  } catch (e) {
    next(e);
  }
});
router.delete('/favorites/:propertyId', authenticate, async (req, res, next) => {
  try {
    const data = await favoriteService.remove(
      (req as AuthRequest).user!.id,
      paramId(req.params.propertyId)
    );
    sendSuccess(res, data);
  } catch (e) {
    next(e);
  }
});

// Payments
router.post('/payments', authenticate, async (req, res, next) => {
  try {
    const input = z
      .object({
        propertyId: z.string().optional(),
        bookingId: z.string().optional(),
        amount: z.number().positive(),
        type: z.enum(['BookingDeposit', 'Rent', 'SecurityDeposit']),
      })
      .parse(req.body);
    const data = await paymentService.create((req as AuthRequest).user!.id, {
      ...input,
      type: input.type as PaymentType,
    });
    sendSuccess(res, data, 201);
  } catch (e) {
    next(e);
  }
});
router.post('/payments/confirm', authenticate, async (req, res, next) => {
  try {
    const { paymentId, transactionId } = z
      .object({ paymentId: z.string(), transactionId: z.string() })
      .parse(req.body);
    const data = await paymentService.confirm(
      paymentId,
      transactionId,
      (req as AuthRequest).user!.id
    );
    sendSuccess(res, data);
  } catch (e) {
    next(e);
  }
});

// Admin
router.patch(
  '/admin/verify',
  authenticate,
  authorize(UserRole.ADMIN),
  (req, res, next) => adminController.verify(req as AuthRequest, res, next)
);
router.get(
  '/admin/pending',
  authenticate,
  authorize(UserRole.ADMIN),
  (req, res, next) => adminController.pending(req as AuthRequest, res, next)
);
router.get(
  '/admin/stats',
  authenticate,
  authorize(UserRole.ADMIN),
  (req, res, next) => adminController.stats(req as AuthRequest, res, next)
);

// AI
router.post('/ai/quiz', authenticate, (req, res, next) =>
  aiController.quiz(req as AuthRequest, res, next)
);
router.post('/ai/chat', authenticate, (req, res, next) =>
  aiController.chat(req as AuthRequest, res, next)
);
router.post('/ai/similar', (req, res, next) =>
  aiController.similar(req as AuthRequest, res, next)
);

// Users profile
router.get('/users/profile', authenticate, async (req, res, next) => {
  try {
    const { prisma } = await import('../config/database');
    const user = await prisma.user.findUnique({
      where: { id: (req as AuthRequest).user!.id },
    });
    if (!user) throw new Error('Not found');
    sendSuccess(res, {
      id: user.id,
      email: user.email,
      name: user.name,
      phone: user.phone,
      role: user.role,
      avatarUrl: user.avatarUrl,
      bio: user.bio,
      city: user.city,
      preferences: user.preferences as Record<string, unknown> | null,
      createdAt: user.createdAt.toISOString(),
      updatedAt: user.updatedAt.toISOString(),
    });
  } catch (e) {
    next(e);
  }
});

router.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'nestfinder-api' });
});

export default router;
