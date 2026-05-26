import { Property } from './property';
export interface Favorite {
    id: string;
    userId: string;
    propertyId: string;
    createdAt: string;
}
export interface FavoriteWithProperty extends Favorite {
    property: Property;
}
