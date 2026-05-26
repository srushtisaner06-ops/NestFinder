import { Amenity, BHKType, FurnishedStatus, PropertySortBy, PropertyType } from '../enums';
import { PaginationQuery } from './pagination';
/** Query params for GET /properties */
export interface PropertyFilters extends PaginationQuery {
    search?: string;
    city?: string;
    state?: string;
    country?: string;
    minPrice?: number;
    maxPrice?: number;
    bhkType?: BHKType;
    propertyType?: PropertyType;
    furnishedStatus?: FurnishedStatus;
    amenities?: Amenity[];
    verifiedOnly?: boolean;
    petFriendly?: boolean;
    parkingAvailable?: boolean;
    ownerId?: string;
    sortBy?: PropertySortBy;
    /** Radius search in km from lat/lng */
    lat?: number;
    lng?: number;
    radiusKm?: number;
}
