import { prisma } from '../config/database';
import { AppError } from '../middleware/errorHandler';
import { mapProperty } from '../utils/mappers';

export class FavoriteService {
  async list(userId: string) {
    const favorites = await prisma.favorite.findMany({
      where: { userId },
      include: { property: true },
      orderBy: { createdAt: 'desc' },
    });

    return favorites.map((f) => ({
      id: f.id,
      userId: f.userId,
      propertyId: f.propertyId,
      createdAt: f.createdAt.toISOString(),
      property: mapProperty(f.property),
    }));
  }

  async add(userId: string, propertyId: string) {
    const property = await prisma.property.findUnique({ where: { id: propertyId } });
    if (!property) throw new AppError('Property not found', 404);

    const favorite = await prisma.favorite.upsert({
      where: { userId_propertyId: { userId, propertyId } },
      create: { userId, propertyId },
      update: {},
    });

    return {
      id: favorite.id,
      userId: favorite.userId,
      propertyId: favorite.propertyId,
      createdAt: favorite.createdAt.toISOString(),
    };
  }

  async remove(userId: string, propertyId: string) {
    await prisma.favorite.deleteMany({ where: { userId, propertyId } });
    return { propertyId };
  }
}

export const favoriteService = new FavoriteService();
