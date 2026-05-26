/** User roles */
export enum UserRole {
  OWNER = 'OWNER',
  RENTER = 'RENTER',
  ADMIN = 'ADMIN',
}

/** Property classification */
export enum PropertyType {
  APARTMENT = 'Apartment',
  VILLA = 'Villa',
  STUDIO = 'Studio',
  PG = 'PG',
  INDEPENDENT_HOUSE = 'Independent House',
}

/** Bedroom configuration */
export enum BHKType {
  RK_1 = '1RK',
  BHK_1 = '1BHK',
  BHK_2 = '2BHK',
  BHK_3 = '3BHK',
  BHK_4_PLUS = '4BHK+',
}

/** Furnishing level */
export enum FurnishedStatus {
  FURNISHED = 'Furnished',
  SEMI_FURNISHED = 'Semi-Furnished',
  UNFURNISHED = 'Unfurnished',
}

/** Admin verification state */
export enum VerificationStatus {
  PENDING = 'Pending',
  APPROVED = 'Approved',
  REJECTED = 'Rejected',
}

/** Listing availability */
export enum AvailabilityStatus {
  AVAILABLE = 'Available',
  RENTED = 'Rented',
  UNAVAILABLE = 'Unavailable',
}

/** Standard amenity tags */
export enum Amenity {
  WIFI = 'WiFi',
  PARKING = 'Parking',
  GYM = 'Gym',
  POOL = 'Pool',
  LIFT = 'Lift',
  SECURITY = 'Security',
  POWER_BACKUP = 'Power Backup',
  AC = 'AC',
  BALCONY = 'Balcony',
  GARDEN = 'Garden',
}

/** Booking lifecycle */
export enum BookingStatus {
  PENDING = 'Pending',
  CONFIRMED = 'Confirmed',
  CANCELLED = 'Cancelled',
  COMPLETED = 'Completed',
}

/** Payment lifecycle */
export enum PaymentStatus {
  PENDING = 'Pending',
  SUCCESS = 'Success',
  FAILED = 'Failed',
  REFUNDED = 'Refunded',
}

/** Payment purpose */
export enum PaymentType {
  BOOKING_DEPOSIT = 'BookingDeposit',
  RENT = 'Rent',
  SECURITY_DEPOSIT = 'SecurityDeposit',
}

/** Sort options for property listings */
export enum PropertySortBy {
  PRICE_ASC = 'price_asc',
  PRICE_DESC = 'price_desc',
  NEWEST = 'newest',
  AREA_ASC = 'area_asc',
  AREA_DESC = 'area_desc',
}
