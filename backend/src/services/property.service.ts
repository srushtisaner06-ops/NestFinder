import { Prisma } from '@prisma/client';
import {
  CreatePropertyInput,
  PropertyFilters,
  PropertySortBy,
  UpdatePropertyInput,
  VerificationStatus,
} from '@nestfinder/shared';
import { prisma } from '../config/database';
import { AppError } from '../middleware/errorHandler';
import { mapProperty, mapUser } from '../utils/mappers';

const bhkToPrisma: Record<string, string> = {
  '1RK': 'RK_1',
  '1BHK': 'BHK_1',
  '2BHK': 'BHK_2',
  '3BHK': 'BHK_3',
  '4BHK+': 'BHK_4',
};

const propertyTypeToPrisma: Record<string, string> = {
  Apartment: 'Apartment',
  Villa: 'Villa',
  Studio: 'Studio',
  PG: 'PG',
  'Independent House': 'Independent_House',
};

const furnishedToPrisma: Record<string, string> = {
  Furnished: 'Furnished',
  'Semi-Furnished': 'Semi_Furnished',
  Unfurnished: 'Unfurnished',
};

export class PropertyService {
  async list(filters: PropertyFilters) {
    const page = filters.page ?? 1;
    const limit = Math.min(filters.limit ?? 12, 50);
    const skip = (page - 1) * limit;

    const where: Prisma.PropertyWhereInput = {};

    if (filters.search) {
      where.OR = [
        { title: { contains: filters.search, mode: 'insensitive' } },
        { city: { contains: filters.search, mode: 'insensitive' } },
        { address: { contains: filters.search, mode: 'insensitive' } },
      ];
    }
    if (filters.city) where.city = { equals: filters.city, mode: 'insensitive' };
    if (filters.state) where.state = { equals: filters.state, mode: 'insensitive' };
    if (filters.country) where.country = filters.country;
    if (filters.minPrice !== undefined || filters.maxPrice !== undefined) {
      where.price = {};
      if (filters.minPrice !== undefined) where.price.gte = filters.minPrice;
      if (filters.maxPrice !== undefined) where.price.lte = filters.maxPrice;
    }
    if (filters.bhkType) where.bhkType = bhkToPrisma[filters.bhkType] as never;
    if (filters.propertyType) where.propertyType = propertyTypeToPrisma[filters.propertyType] as never;
    if (filters.furnishedStatus) where.furnishedStatus = furnishedToPrisma[filters.furnishedStatus] as never;
    const amenityFilter = filters.amenities?.length ? filters.amenities : null;
    if (filters.verifiedOnly) where.verificationStatus = 'Approved';
    if (filters.petFriendly !== undefined) where.petFriendly = filters.petFriendly;
    if (filters.parkingAvailable !== undefined) where.parkingAvailable = filters.parkingAvailable;
    if (filters.ownerId) where.ownerId = filters.ownerId;

    const orderBy = this.getOrderBy(filters.sortBy);

    const [items, total] = await Promise.all([
      prisma.property.findMany({ where, skip, take: limit, orderBy }),
      prisma.property.count({ where }),
    ]);

    let data = items.map(mapProperty);

    if (amenityFilter) {
      data = data.filter((p) => amenityFilter.every((a) => p.amenities.includes(a)));
    }

    if (filters.lat !== undefined && filters.lng !== undefined && filters.radiusKm) {
      data = data.filter((p) => {
        const dist = haversineKm(filters.lat!, filters.lng!, p.latitude, p.longitude);
        return dist <= (filters.radiusKm ?? 5);
      });
    }

    const totalPages = Math.ceil(total / limit);
    return {
      data,
      meta: {
        page,
        limit,
        total,
        totalPages,
        hasNext: page < totalPages,
        hasPrev: page > 1,
      },
    };
  }

  async getById(id: string) {
    const property = await prisma.property.findUnique({
      where: { id },
      include: { owner: true },
    });
    if (!property) throw new AppError('Property not found', 404);
    return {
      ...mapProperty(property),
      owner: mapUser(property.owner),
    };
  }

  async create(ownerId: string, input: CreatePropertyInput) {
    const property = await prisma.property.create({
      data: this.toPrismaData(ownerId, input) as Prisma.PropertyCreateInput,
    });
    return mapProperty(property);
  }

  async update(id: string, ownerId: string, input: UpdatePropertyInput, isAdmin = false) {
    const existing = await prisma.property.findUnique({ where: { id } });
    if (!existing) throw new AppError('Property not found', 404);
    if (!isAdmin && existing.ownerId !== ownerId) {
      throw new AppError('Forbidden', 403);
    }

    const property = await prisma.property.update({
      where: { id },
      data: this.toPrismaData(ownerId, input as CreatePropertyInput, true),
    });
    return mapProperty(property);
  }

  async delete(id: string, ownerId: string, isAdmin = false) {
    const existing = await prisma.property.findUnique({ where: { id } });
    if (!existing) throw new AppError('Property not found', 404);
    if (!isAdmin && existing.ownerId !== ownerId) {
      throw new AppError('Forbidden', 403);
    }
    await prisma.property.delete({ where: { id } });
    return { id };
  }

  async verify(propertyId: string, status: VerificationStatus, reason?: string) {
    const property = await prisma.property.update({
      where: { id: propertyId },
      data: {
        verificationStatus: status,
        ...(status === VerificationStatus.REJECTED && reason
          ? { aiSummary: `Rejected: ${reason}` }
          : {}),
      },
    });
    return mapProperty(property);
  }

  async listPending(page = 1, limit = 12) {
    const skip = (page - 1) * limit;
    const where = { verificationStatus: 'Pending' as const };
    const [items, total] = await Promise.all([
      prisma.property.findMany({ where, skip, take: limit, orderBy: { createdAt: 'desc' } }),
      prisma.property.count({ where }),
    ]);
    const totalPages = Math.ceil(total / limit);
    return {
      data: items.map(mapProperty),
      meta: { page, limit, total, totalPages, hasNext: page < totalPages, hasPrev: page > 1 },
    };
  }

  private toPrismaData(
    ownerId: string,
    input: CreatePropertyInput,
    partial = false
  ): Prisma.PropertyCreateInput | Prisma.PropertyUpdateInput {
    const base: Record<string, unknown> = {};
    if (!partial || input.title !== undefined) base.title = input.title;
    if (!partial || input.description !== undefined) base.description = input.description;
    if (!partial || input.price !== undefined) base.price = input.price;
    if (!partial || input.city !== undefined) base.city = input.city;
    if (!partial || input.state !== undefined) base.state = input.state;
    if (!partial || input.country !== undefined) base.country = input.country ?? 'India';
    if (!partial || input.address !== undefined) base.address = input.address;
    if (!partial || input.latitude !== undefined) base.latitude = input.latitude;
    if (!partial || input.longitude !== undefined) base.longitude = input.longitude;
    if (!partial || input.propertyType !== undefined)
      base.propertyType = propertyTypeToPrisma[input.propertyType];
    if (!partial || input.bhkType !== undefined) base.bhkType = bhkToPrisma[input.bhkType];
    if (!partial || input.bathrooms !== undefined) base.bathrooms = input.bathrooms;
    if (!partial || input.areaSqFt !== undefined) base.areaSqFt = input.areaSqFt;
    if (!partial || input.furnishedStatus !== undefined)
      base.furnishedStatus = furnishedToPrisma[input.furnishedStatus];
    if (!partial || input.amenities !== undefined) base.amenities = input.amenities ?? [];
    if (!partial || input.images !== undefined) base.images = input.images ?? [];
    if (!partial || input.availabilityStatus !== undefined)
      base.availabilityStatus = input.availabilityStatus;
    if (!partial || input.nearbyPlaces !== undefined)
      base.nearbyPlaces = input.nearbyPlaces ?? [];
    if (!partial || input.rules !== undefined) base.rules = input.rules ?? [];
    if (!partial || input.petFriendly !== undefined) base.petFriendly = input.petFriendly ?? false;
    if (!partial || input.parkingAvailable !== undefined)
      base.parkingAvailable = input.parkingAvailable ?? false;

    if (!partial) {
      return { ...base, owner: { connect: { id: ownerId } } } as Prisma.PropertyCreateInput;
    }
    return base as Prisma.PropertyUpdateInput;
  }

  private getOrderBy(sortBy?: PropertySortBy): Prisma.PropertyOrderByWithRelationInput {
    switch (sortBy) {
      case PropertySortBy.PRICE_ASC:
        return { price: 'asc' };
      case PropertySortBy.PRICE_DESC:
        return { price: 'desc' };
      case PropertySortBy.AREA_ASC:
        return { areaSqFt: 'asc' };
      case PropertySortBy.AREA_DESC:
        return { areaSqFt: 'desc' };
      default:
        return { createdAt: 'desc' };
    }
  }
}

function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export const propertyService = new PropertyService();
