import { AuthResponse, LoginInput, RegisterInput, UpdateProfileInput, User, UserProfile } from '../types/user';
import { Booking, BookingWithProperty, CreateBookingInput, UpdateBookingInput } from '../types/booking';
import { CreatePaymentInput, Payment, SandboxPaymentResponse } from '../types/payment';
import { CreatePropertyInput, Property, PropertyWithOwner, UpdatePropertyInput } from '../types/property';
import { Favorite, FavoriteWithProperty } from '../types/favorite';
import { CreateReviewInput, Review, ReviewWithUser } from '../types/review';
import { PaginatedResponse } from '../types/pagination';
import { PropertyFilters } from '../types/filters';
import { PropertyChatRequest, PropertyChatResponse, QuizAnswers, QuizRecommendationResponse, SimilarPropertiesRequest, SimilarPropertiesResponse } from '../types/ai';
import { VerificationStatus } from '../enums';
/** Standard API envelope */
export interface ApiResponse<T> {
    success: boolean;
    data: T;
    message?: string;
}
export interface ApiError {
    success: false;
    error: string;
    code?: string;
    details?: Record<string, string[]>;
}
export declare namespace AuthApi {
    type RegisterBody = RegisterInput;
    type RegisterResponse = ApiResponse<AuthResponse>;
    type LoginBody = LoginInput;
    type LoginResponse = ApiResponse<AuthResponse>;
    type MeResponse = ApiResponse<User>;
}
export declare namespace UsersApi {
    type GetProfileResponse = ApiResponse<UserProfile>;
    type UpdateProfileBody = UpdateProfileInput;
    type UpdateProfileResponse = ApiResponse<UserProfile>;
}
export declare namespace PropertiesApi {
    type ListQuery = PropertyFilters;
    type ListResponse = ApiResponse<PaginatedResponse<Property>>;
    type GetByIdResponse = ApiResponse<PropertyWithOwner>;
    type CreateBody = CreatePropertyInput;
    type CreateResponse = ApiResponse<Property>;
    type UpdateBody = UpdatePropertyInput;
    type UpdateResponse = ApiResponse<Property>;
    type DeleteResponse = ApiResponse<{
        id: string;
    }>;
    type UploadImagesBody = {
        images: string[];
    };
    type UploadImagesResponse = ApiResponse<{
        urls: string[];
    }>;
}
export declare namespace BookingsApi {
    type ListResponse = ApiResponse<BookingWithProperty[]>;
    type CreateBody = CreateBookingInput;
    type CreateResponse = ApiResponse<Booking>;
    type UpdateBody = UpdateBookingInput;
    type UpdateResponse = ApiResponse<Booking>;
    type CancelResponse = ApiResponse<Booking>;
}
export declare namespace PaymentsApi {
    type CreateBody = CreatePaymentInput;
    type CreateResponse = ApiResponse<SandboxPaymentResponse>;
    type GetByIdResponse = ApiResponse<Payment>;
    type ConfirmBody = {
        paymentId: string;
        transactionId: string;
    };
    type ConfirmResponse = ApiResponse<Payment>;
}
export declare namespace FavoritesApi {
    type ListResponse = ApiResponse<FavoriteWithProperty[]>;
    type AddBody = {
        propertyId: string;
    };
    type AddResponse = ApiResponse<Favorite>;
    type RemoveResponse = ApiResponse<{
        propertyId: string;
    }>;
}
export declare namespace ReviewsApi {
    type ListByPropertyResponse = ApiResponse<ReviewWithUser[]>;
    type CreateBody = CreateReviewInput;
    type CreateResponse = ApiResponse<Review>;
}
export declare namespace AdminApi {
    type VerifyBody = {
        propertyId: string;
        status: VerificationStatus;
        reason?: string;
    };
    type VerifyResponse = ApiResponse<Property>;
    type PendingListResponse = ApiResponse<PaginatedResponse<Property>>;
    type StatsResponse = ApiResponse<{
        totalUsers: number;
        totalProperties: number;
        pendingVerifications: number;
        totalBookings: number;
    }>;
}
export declare namespace AIApi {
    type QuizBody = QuizAnswers;
    type QuizResponse = ApiResponse<QuizRecommendationResponse>;
    type ChatBody = PropertyChatRequest;
    type ChatResponse = ApiResponse<PropertyChatResponse>;
    type SimilarBody = SimilarPropertiesRequest;
    type SimilarResponse = ApiResponse<SimilarPropertiesResponse>;
    type GenerateAgreementBody = {
        propertyId: string;
        renterId: string;
    };
    type GenerateAgreementResponse = ApiResponse<{
        pdfUrl: string;
    }>;
}
export declare const API_ROUTES: {
    readonly AUTH: {
        readonly REGISTER: "POST /api/auth/register";
        readonly LOGIN: "POST /api/auth/login";
        readonly ME: "GET /api/auth/me";
        readonly REFRESH: "POST /api/auth/refresh";
    };
    readonly USERS: {
        readonly PROFILE: "GET /api/users/profile";
        readonly UPDATE_PROFILE: "PATCH /api/users/profile";
    };
    readonly PROPERTIES: {
        readonly LIST: "GET /api/properties";
        readonly GET: "GET /api/properties/:id";
        readonly CREATE: "POST /api/properties";
        readonly UPDATE: "PATCH /api/properties/:id";
        readonly DELETE: "DELETE /api/properties/:id";
        readonly UPLOAD: "POST /api/properties/:id/images";
        readonly AGREEMENT: "GET /api/properties/:id/agreement";
    };
    readonly BOOKINGS: {
        readonly LIST: "GET /api/bookings";
        readonly CREATE: "POST /api/bookings";
        readonly UPDATE: "PATCH /api/bookings/:id";
        readonly CANCEL: "DELETE /api/bookings/:id";
    };
    readonly PAYMENTS: {
        readonly CREATE: "POST /api/payments";
        readonly GET: "GET /api/payments/:id";
        readonly CONFIRM: "POST /api/payments/confirm";
    };
    readonly FAVORITES: {
        readonly LIST: "GET /api/favorites";
        readonly ADD: "POST /api/favorites";
        readonly REMOVE: "DELETE /api/favorites/:propertyId";
    };
    readonly REVIEWS: {
        readonly LIST: "GET /api/properties/:id/reviews";
        readonly CREATE: "POST /api/reviews";
    };
    readonly ADMIN: {
        readonly VERIFY: "PATCH /api/admin/verify";
        readonly PENDING: "GET /api/admin/pending";
        readonly STATS: "GET /api/admin/stats";
    };
    readonly AI: {
        readonly QUIZ: "POST /api/ai/quiz";
        readonly CHAT: "POST /api/ai/chat";
        readonly SIMILAR: "POST /api/ai/similar";
    };
};
