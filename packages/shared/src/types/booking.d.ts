import { BookingStatus } from '../enums';
export interface Booking {
    id: string;
    propertyId: string;
    renterId: string;
    visitDate: string;
    visitTime: string;
    status: BookingStatus;
    notes: string | null;
    createdAt: string;
    updatedAt: string;
}
export interface BookingWithProperty extends Booking {
    property: {
        id: string;
        title: string;
        address: string;
        city: string;
        images: string[];
        price: number;
    };
}
export interface CreateBookingInput {
    propertyId: string;
    visitDate: string;
    visitTime: string;
    notes?: string;
}
export interface UpdateBookingInput {
    visitDate?: string;
    visitTime?: string;
    status?: BookingStatus;
    notes?: string;
}
