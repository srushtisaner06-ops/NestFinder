import { Response, NextFunction } from 'express';
import { UserRole } from '@nestfinder/shared';
import { propertyService } from '../services/property.service';
import { uploadService } from '../services/upload.service';
import { sendSuccess } from '../utils/apiResponse';
import {
  createPropertySchema,
  updatePropertySchema,
  propertyQuerySchema,
} from '../validators/property.validator';
import { AuthRequest } from '../middleware/auth';
import { paramId } from '../utils/params';
import { Amenity, PropertyFilters, PropertySortBy } from '@nestfinder/shared';

export class PropertyController {
  async list(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const filters = propertyQuerySchema.parse(req.query);
      const amenities = req.query.amenities;
      if (typeof amenities === 'string') {
        filters.amenities = amenities.split(',') as Amenity[];
      }
      const result = await propertyService.list({
        ...filters,
        amenities: filters.amenities as Amenity[] | undefined,
        sortBy: filters.sortBy as PropertySortBy | undefined,
      } as PropertyFilters);
      sendSuccess(res, result);
    } catch (e) {
      next(e);
    }
  }

  async getById(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const property = await propertyService.getById(paramId(req.params.id));
      sendSuccess(res, property);
    } catch (e) {
      next(e);
    }
  }

  async create(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const input = createPropertySchema.parse(req.body);
      const property = await propertyService.create(req.user!.id, input);
      sendSuccess(res, property, 201);
    } catch (e) {
      next(e);
    }
  }

  async update(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const input = updatePropertySchema.parse(req.body);
      const isAdmin = req.user!.role === UserRole.ADMIN;
      const property = await propertyService.update(
        paramId(req.params.id),
        req.user!.id,
        input,
        isAdmin
      );
      sendSuccess(res, property);
    } catch (e) {
      next(e);
    }
  }

  async delete(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const isAdmin = req.user!.role === UserRole.ADMIN;
      const result = await propertyService.delete(paramId(req.params.id), req.user!.id, isAdmin);
      sendSuccess(res, result);
    } catch (e) {
      next(e);
    }
  }

  async uploadImages(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const files = req.files as Express.Multer.File[];
      const urls = await uploadService.uploadImages(files ?? []);
      sendSuccess(res, { urls });
    } catch (e) {
      next(e);
    }
  }
}

export const propertyController = new PropertyController();
