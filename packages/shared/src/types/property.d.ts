import { Amenity, AvailabilityStatus, BHKType, FurnishedStatus, PropertyType, VerificationStatus } from '../enums';
/** Nearby point of interest attached to a listing */
export interface NearbyPlace {
    name: string;
    type: string;
    distanceKm: number;
}
/** Core property entity — mirrors Prisma Property model */
export interface Property {
    id: string;
    title: string;
    description: string;
    price: number;
    city: string;
    state: string;
    country: string;
    address: string;
    latitude: number;
    longitude: number;
    propertyType: PropertyType;
    bhkType: BHKType;
    bathrooms: number;
    areaSqFt: number;
    furnishedStatus: FurnishedStatus;
    amenities: Amenity[];
    images: string[];
    ownerId: string;
    availabilityStatus: AvailabilityStatus;
    verificationStatus: VerificationStatus;
    nearbyPlaces: NearbyPlace[];
    aiSummary: string | null;
    rules: string[];
    petFriendly: boolean;
    parkingAvailable: boolean;
    createdAt: string;
    updatedAt: string;
}
/** Property with owner summary for detail views */
export interface PropertyWithOwner extends Property {
    owner: {
        id: string;
        name: string;
        email: string;
        phone: string | null;
        avatarUrl: string | null;
    };
}
/** Payload for creating a new listing */
export interface CreatePropertyInput {
    title: string;
    description: string;
    price: number;
    city: string;
    state: string;
    country: string;
    address: string;
    latitude: number;
    longitude: number;
    propertyType: PropertyType;
    bhkType: BHKType;
    bathrooms: number;
    areaSqFt: number;
    furnishedStatus: FurnishedStatus;
    amenities: Amenity[];
    images?: string[];
    availabilityStatus?: AvailabilityStatus;
    nearbyPlaces?: NearbyPlace[];
    rules?: string[];
    petFriendly?: boolean;
    parkingAvailable?: boolean;
}
/** Payload for updating an existing listing */
export type UpdatePropertyInput = Partial<CreatePropertyInput>;
