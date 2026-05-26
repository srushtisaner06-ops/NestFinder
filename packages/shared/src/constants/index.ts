import { Amenity, BHKType, FurnishedStatus, PropertyType } from '../enums';

export const APP_NAME = 'NestFinder';

export const DEFAULT_PAGE_SIZE = 12;
export const MAX_PAGE_SIZE = 50;

export const JWT_EXPIRES_IN = '7d';
export const BCRYPT_ROUNDS = 12;

export const PROPERTY_TYPES = Object.values(PropertyType);
export const BHK_TYPES = Object.values(BHKType);
export const FURNISHED_STATUSES = Object.values(FurnishedStatus);
export const AMENITIES = Object.values(Amenity);

export const PRICE_RANGE = { min: 0, max: 500000 } as const;

export const QUIZ_QUESTIONS = [
  { id: 'budget', label: 'What is your monthly budget?', type: 'range' },
  { id: 'preferredCity', label: 'Which city do you prefer?', type: 'text' },
  { id: 'bhkType', label: 'Preferred BHK type?', type: 'select' },
  { id: 'amenities', label: 'Must-have amenities?', type: 'multi' },
  { id: 'lifestyle', label: 'Lifestyle preferences?', type: 'multi' },
  { id: 'commuteNeeds', label: 'Work commute needs?', type: 'text' },
] as const;

export const NEARBY_RADIUS_KM_DEFAULT = 5;

export const CLOUDINARY_FOLDER = 'nestfinder/properties';

export const MOCK_PROPERTIES_COUNT = 24;
