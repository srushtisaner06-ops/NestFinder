import {
  Amenity,
  AvailabilityStatus,
  BHKType,
  FurnishedStatus,
  PropertyType,
  VerificationStatus,
} from '@nestfinder/shared';
import { Property as PrismaProperty, User as PrismaUser } from '@prisma/client';

const bhkMap: Record<string, BHKType> = {
  '1RK': BHKType.RK_1,
  '1BHK': BHKType.BHK_1,
  '2BHK': BHKType.BHK_2,
  '3BHK': BHKType.BHK_3,
  '4BHK+': BHKType.BHK_4_PLUS,
};

const bhkReverse: Record<string, string> = {
  RK_1: '1RK',
  BHK_1: '1BHK',
  BHK_2: '2BHK',
  BHK_3: '3BHK',
  BHK_4: '4BHK+',
};

const propertyTypeMap: Record<string, PropertyType> = {
  Apartment: PropertyType.APARTMENT,
  Villa: PropertyType.VILLA,
  Studio: PropertyType.STUDIO,
  PG: PropertyType.PG,
  'Independent House': PropertyType.INDEPENDENT_HOUSE,
  Independent_House: PropertyType.INDEPENDENT_HOUSE,
};

const furnishedMap: Record<string, FurnishedStatus> = {
  Furnished: FurnishedStatus.FURNISHED,
  'Semi-Furnished': FurnishedStatus.SEMI_FURNISHED,
  Semi_Furnished: FurnishedStatus.SEMI_FURNISHED,
  Unfurnished: FurnishedStatus.UNFURNISHED,
};

function asStringArray(value: unknown): string[] {
  if (Array.isArray(value)) return value as string[];
  if (typeof value === 'string') {
    try {
      return JSON.parse(value) as string[];
    } catch {
      return [];
    }
  }
  return [];
}

export function mapProperty(p: PrismaProperty) {
  return {
    id: p.id,
    title: p.title,
    description: p.description,
    price: p.price,
    city: p.city,
    state: p.state,
    country: p.country,
    address: p.address,
    latitude: p.latitude,
    longitude: p.longitude,
    propertyType: propertyTypeMap[p.propertyType] ?? PropertyType.APARTMENT,
    bhkType: bhkMap[bhkReverse[p.bhkType] ?? p.bhkType] ?? BHKType.BHK_2,
    bathrooms: p.bathrooms,
    areaSqFt: p.areaSqFt,
    furnishedStatus: furnishedMap[p.furnishedStatus] ?? FurnishedStatus.UNFURNISHED,
    amenities: asStringArray(p.amenities) as Amenity[],
    images: asStringArray(p.images),
    ownerId: p.ownerId,
    availabilityStatus: p.availabilityStatus as AvailabilityStatus,
    verificationStatus: p.verificationStatus as VerificationStatus,
    nearbyPlaces: (p.nearbyPlaces as { name: string; type: string; distanceKm: number }[]) ?? [],
    aiSummary: p.aiSummary,
    rules: asStringArray(p.rules),
    petFriendly: p.petFriendly,
    parkingAvailable: p.parkingAvailable,
    createdAt: p.createdAt.toISOString(),
    updatedAt: p.updatedAt.toISOString(),
  };
}

export function mapUser(u: PrismaUser) {
  return {
    id: u.id,
    email: u.email,
    name: u.name,
    phone: u.phone,
    role: u.role,
    avatarUrl: u.avatarUrl,
    createdAt: u.createdAt.toISOString(),
    updatedAt: u.updatedAt.toISOString(),
  };
}
