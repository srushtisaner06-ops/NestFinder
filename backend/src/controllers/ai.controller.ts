import { Response, NextFunction } from 'express';
import { z } from 'zod';
import { Amenity, BHKType } from '@nestfinder/shared';
import { aiService } from '../services/ai.service';
import { pdfService } from '../services/pdf.service';
import { sendSuccess } from '../utils/apiResponse';
import { AuthRequest } from '../middleware/auth';
import { paramId } from '../utils/params';

const quizSchema = z.object({
  budget: z.object({ min: z.number(), max: z.number() }),
  preferredCity: z.string(),
  bhkType: z.nativeEnum(BHKType),
  amenities: z.array(z.nativeEnum(Amenity)),
  lifestyle: z.array(z.string()),
  commuteNeeds: z.string(),
  petFriendly: z.boolean().optional(),
  furnishedPreference: z.string().optional(),
});

export class AIController {
  async quiz(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const answers = quizSchema.parse(req.body);
      const result = await aiService.quizRecommend(req.user!.id, answers);
      sendSuccess(res, result);
    } catch (e) {
      next(e);
    }
  }

  async chat(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { propertyId, message } = z
        .object({ propertyId: z.string(), message: z.string() })
        .parse(req.body);
      const result = await aiService.propertyChat(req.user!.id, propertyId, message);
      sendSuccess(res, result);
    } catch (e) {
      next(e);
    }
  }

  async similar(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { propertyId, limit } = z
        .object({ propertyId: z.string(), limit: z.number().optional() })
        .parse(req.body);
      const result = await aiService.findSimilar(propertyId, limit);
      sendSuccess(res, result);
    } catch (e) {
      next(e);
    }
  }

  async agreement(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const propertyId = paramId(req.params.id);
      const result = await pdfService.generateRentalAgreement(propertyId, req.user!.id);
      sendSuccess(res, result);
    } catch (e) {
      next(e);
    }
  }
}

export const aiController = new AIController();
