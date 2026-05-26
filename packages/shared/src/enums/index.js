"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PropertySortBy = exports.PaymentType = exports.PaymentStatus = exports.BookingStatus = exports.Amenity = exports.AvailabilityStatus = exports.VerificationStatus = exports.FurnishedStatus = exports.BHKType = exports.PropertyType = exports.UserRole = void 0;
/** User roles */
var UserRole;
(function (UserRole) {
    UserRole["OWNER"] = "OWNER";
    UserRole["RENTER"] = "RENTER";
    UserRole["ADMIN"] = "ADMIN";
})(UserRole || (exports.UserRole = UserRole = {}));
/** Property classification */
var PropertyType;
(function (PropertyType) {
    PropertyType["APARTMENT"] = "Apartment";
    PropertyType["VILLA"] = "Villa";
    PropertyType["STUDIO"] = "Studio";
    PropertyType["PG"] = "PG";
    PropertyType["INDEPENDENT_HOUSE"] = "Independent House";
})(PropertyType || (exports.PropertyType = PropertyType = {}));
/** Bedroom configuration */
var BHKType;
(function (BHKType) {
    BHKType["RK_1"] = "1RK";
    BHKType["BHK_1"] = "1BHK";
    BHKType["BHK_2"] = "2BHK";
    BHKType["BHK_3"] = "3BHK";
    BHKType["BHK_4_PLUS"] = "4BHK+";
})(BHKType || (exports.BHKType = BHKType = {}));
/** Furnishing level */
var FurnishedStatus;
(function (FurnishedStatus) {
    FurnishedStatus["FURNISHED"] = "Furnished";
    FurnishedStatus["SEMI_FURNISHED"] = "Semi-Furnished";
    FurnishedStatus["UNFURNISHED"] = "Unfurnished";
})(FurnishedStatus || (exports.FurnishedStatus = FurnishedStatus = {}));
/** Admin verification state */
var VerificationStatus;
(function (VerificationStatus) {
    VerificationStatus["PENDING"] = "Pending";
    VerificationStatus["APPROVED"] = "Approved";
    VerificationStatus["REJECTED"] = "Rejected";
})(VerificationStatus || (exports.VerificationStatus = VerificationStatus = {}));
/** Listing availability */
var AvailabilityStatus;
(function (AvailabilityStatus) {
    AvailabilityStatus["AVAILABLE"] = "Available";
    AvailabilityStatus["RENTED"] = "Rented";
    AvailabilityStatus["UNAVAILABLE"] = "Unavailable";
})(AvailabilityStatus || (exports.AvailabilityStatus = AvailabilityStatus = {}));
/** Standard amenity tags */
var Amenity;
(function (Amenity) {
    Amenity["WIFI"] = "WiFi";
    Amenity["PARKING"] = "Parking";
    Amenity["GYM"] = "Gym";
    Amenity["POOL"] = "Pool";
    Amenity["LIFT"] = "Lift";
    Amenity["SECURITY"] = "Security";
    Amenity["POWER_BACKUP"] = "Power Backup";
    Amenity["AC"] = "AC";
    Amenity["BALCONY"] = "Balcony";
    Amenity["GARDEN"] = "Garden";
})(Amenity || (exports.Amenity = Amenity = {}));
/** Booking lifecycle */
var BookingStatus;
(function (BookingStatus) {
    BookingStatus["PENDING"] = "Pending";
    BookingStatus["CONFIRMED"] = "Confirmed";
    BookingStatus["CANCELLED"] = "Cancelled";
    BookingStatus["COMPLETED"] = "Completed";
})(BookingStatus || (exports.BookingStatus = BookingStatus = {}));
/** Payment lifecycle */
var PaymentStatus;
(function (PaymentStatus) {
    PaymentStatus["PENDING"] = "Pending";
    PaymentStatus["SUCCESS"] = "Success";
    PaymentStatus["FAILED"] = "Failed";
    PaymentStatus["REFUNDED"] = "Refunded";
})(PaymentStatus || (exports.PaymentStatus = PaymentStatus = {}));
/** Payment purpose */
var PaymentType;
(function (PaymentType) {
    PaymentType["BOOKING_DEPOSIT"] = "BookingDeposit";
    PaymentType["RENT"] = "Rent";
    PaymentType["SECURITY_DEPOSIT"] = "SecurityDeposit";
})(PaymentType || (exports.PaymentType = PaymentType = {}));
/** Sort options for property listings */
var PropertySortBy;
(function (PropertySortBy) {
    PropertySortBy["PRICE_ASC"] = "price_asc";
    PropertySortBy["PRICE_DESC"] = "price_desc";
    PropertySortBy["NEWEST"] = "newest";
    PropertySortBy["AREA_ASC"] = "area_asc";
    PropertySortBy["AREA_DESC"] = "area_desc";
})(PropertySortBy || (exports.PropertySortBy = PropertySortBy = {}));
