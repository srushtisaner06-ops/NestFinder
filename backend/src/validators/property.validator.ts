import { z } from 'zod';
import {
  Amenity,
  AvailabilityStatus,
  BHKType,
  FurnishedStatus,
  PropertyType,
} from '@nestfinder/shared';

const nearbyPlaceSchema = z.object({
  name: z.string(),
  type: z.string(),
  distanceKm: z.number().min(0),
});

export const createPropertySchema = z.object({
  title: z.string().min(5),
  description: z.string().min(20),
  price: z.number().positive(),
  city: z.string().min(2),
  state: z.string().min(2),
  country: z.string().default('India'),
  address: z.string().min(5),
  latitude: z.number(),
  longitude: z.number(),
  propertyType: z.nativeEnum(PropertyType),
  bhkType: z.nativeEnum(BHKType),
  bathrooms: z.number().int().min(1),
  areaSqFt: z.number().positive(),
  furnishedStatus: z.nativeEnum(FurnishedStatus),
  amenities: z.array(z.nativeEnum(Amenity)),
  images: z.array(z.string().url()).optional(),
  availabilityStatus: z.nativeEnum(AvailabilityStatus).optional(),
  nearbyPlaces: z.array(nearbyPlaceSchema).optional(),
  rules: z.array(z.string()).optional(),
  petFriendly: z.boolean().optional(),
  parkingAvailable: z.boolean().optional(),
});

export const updatePropertySchema = createPropertySchema.partial();

export const propertyQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(50).default(12),
  search: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  country: z.string().optional(),
  minPrice: z.coerce.number().optional(),
  maxPrice: z.coerce.number().optional(),
  bhkType: z.nativeEnum(BHKType).optional(),
  propertyType: z.nativeEnum(PropertyType).optional(),
  furnishedStatus: z.nativeEnum(FurnishedStatus).optional(),
  amenities: z.union([z.string(), z.array(z.string())]).optional(),
  verifiedOnly: z.coerce.boolean().optional(),
  petFriendly: z.coerce.boolean().optional(),
  parkingAvailable: z.coerce.boolean().optional(),
  ownerId: z.string().optional(),
  sortBy: z.enum(['price_asc', 'price_desc', 'newest', 'area_asc', 'area_desc']).optional(),
  lat: z.coerce.number().optional(),
  lng: z.coerce.number().optional(),
  radiusKm: z.coerce.number().optional(),
});
