"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MOCK_PROPERTIES_COUNT = exports.CLOUDINARY_FOLDER = exports.NEARBY_RADIUS_KM_DEFAULT = exports.QUIZ_QUESTIONS = exports.PRICE_RANGE = exports.AMENITIES = exports.FURNISHED_STATUSES = exports.BHK_TYPES = exports.PROPERTY_TYPES = exports.BCRYPT_ROUNDS = exports.JWT_EXPIRES_IN = exports.MAX_PAGE_SIZE = exports.DEFAULT_PAGE_SIZE = exports.APP_NAME = void 0;
const enums_1 = require("../enums");
exports.APP_NAME = 'NestFinder';
exports.DEFAULT_PAGE_SIZE = 12;
exports.MAX_PAGE_SIZE = 50;
exports.JWT_EXPIRES_IN = '7d';
exports.BCRYPT_ROUNDS = 12;
exports.PROPERTY_TYPES = Object.values(enums_1.PropertyType);
exports.BHK_TYPES = Object.values(enums_1.BHKType);
exports.FURNISHED_STATUSES = Object.values(enums_1.FurnishedStatus);
exports.AMENITIES = Object.values(enums_1.Amenity);
exports.PRICE_RANGE = { min: 0, max: 500000 };
exports.QUIZ_QUESTIONS = [
    { id: 'budget', label: 'What is your monthly budget?', type: 'range' },
    { id: 'preferredCity', label: 'Which city do you prefer?', type: 'text' },
    { id: 'bhkType', label: 'Preferred BHK type?', type: 'select' },
    { id: 'amenities', label: 'Must-have amenities?', type: 'multi' },
    { id: 'lifestyle', label: 'Lifestyle preferences?', type: 'multi' },
    { id: 'commuteNeeds', label: 'Work commute needs?', type: 'text' },
];
exports.NEARBY_RADIUS_KM_DEFAULT = 5;
exports.CLOUDINARY_FOLDER = 'nestfinder/properties';
exports.MOCK_PROPERTIES_COUNT = 24;
