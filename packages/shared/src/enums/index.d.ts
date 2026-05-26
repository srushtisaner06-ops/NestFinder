/** User roles */
export declare enum UserRole {
    OWNER = "OWNER",
    RENTER = "RENTER",
    ADMIN = "ADMIN"
}
/** Property classification */
export declare enum PropertyType {
    APARTMENT = "Apartment",
    VILLA = "Villa",
    STUDIO = "Studio",
    PG = "PG",
    INDEPENDENT_HOUSE = "Independent House"
}
/** Bedroom configuration */
export declare enum BHKType {
    RK_1 = "1RK",
    BHK_1 = "1BHK",
    BHK_2 = "2BHK",
    BHK_3 = "3BHK",
    BHK_4_PLUS = "4BHK+"
}
/** Furnishing level */
export declare enum FurnishedStatus {
    FURNISHED = "Furnished",
    SEMI_FURNISHED = "Semi-Furnished",
    UNFURNISHED = "Unfurnished"
}
/** Admin verification state */
export declare enum VerificationStatus {
    PENDING = "Pending",
    APPROVED = "Approved",
    REJECTED = "Rejected"
}
/** Listing availability */
export declare enum AvailabilityStatus {
    AVAILABLE = "Available",
    RENTED = "Rented",
    UNAVAILABLE = "Unavailable"
}
/** Standard amenity tags */
export declare enum Amenity {
    WIFI = "WiFi",
    PARKING = "Parking",
    GYM = "Gym",
    POOL = "Pool",
    LIFT = "Lift",
    SECURITY = "Security",
    POWER_BACKUP = "Power Backup",
    AC = "AC",
    BALCONY = "Balcony",
    GARDEN = "Garden"
}
/** Booking lifecycle */
export declare enum BookingStatus {
    PENDING = "Pending",
    CONFIRMED = "Confirmed",
    CANCELLED = "Cancelled",
    COMPLETED = "Completed"
}
/** Payment lifecycle */
export declare enum PaymentStatus {
    PENDING = "Pending",
    SUCCESS = "Success",
    FAILED = "Failed",
    REFUNDED = "Refunded"
}
/** Payment purpose */
export declare enum PaymentType {
    BOOKING_DEPOSIT = "BookingDeposit",
    RENT = "Rent",
    SECURITY_DEPOSIT = "SecurityDeposit"
}
/** Sort options for property listings */
export declare enum PropertySortBy {
    PRICE_ASC = "price_asc",
    PRICE_DESC = "price_desc",
    NEWEST = "newest",
    AREA_ASC = "area_asc",
    AREA_DESC = "area_desc"
}
