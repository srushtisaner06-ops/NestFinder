import { Amenity, BHKType, FurnishedStatus, PropertyType } from '../enums';
export declare const APP_NAME = "NestFinder";
export declare const DEFAULT_PAGE_SIZE = 12;
export declare const MAX_PAGE_SIZE = 50;
export declare const JWT_EXPIRES_IN = "7d";
export declare const BCRYPT_ROUNDS = 12;
export declare const PROPERTY_TYPES: PropertyType[];
export declare const BHK_TYPES: BHKType[];
export declare const FURNISHED_STATUSES: FurnishedStatus[];
export declare const AMENITIES: Amenity[];
export declare const PRICE_RANGE: {
    readonly min: 0;
    readonly max: 500000;
};
export declare const QUIZ_QUESTIONS: readonly [{
    readonly id: "budget";
    readonly label: "What is your monthly budget?";
    readonly type: "range";
}, {
    readonly id: "preferredCity";
    readonly label: "Which city do you prefer?";
    readonly type: "text";
}, {
    readonly id: "bhkType";
    readonly label: "Preferred BHK type?";
    readonly type: "select";
}, {
    readonly id: "amenities";
    readonly label: "Must-have amenities?";
    readonly type: "multi";
}, {
    readonly id: "lifestyle";
    readonly label: "Lifestyle preferences?";
    readonly type: "multi";
}, {
    readonly id: "commuteNeeds";
    readonly label: "Work commute needs?";
    readonly type: "text";
}];
export declare const NEARBY_RADIUS_KM_DEFAULT = 5;
export declare const CLOUDINARY_FOLDER = "nestfinder/properties";
export declare const MOCK_PROPERTIES_COUNT = 24;
