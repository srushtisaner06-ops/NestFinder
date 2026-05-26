import {
  AuthResponse,
  LoginInput,
  RegisterInput,
  UpdateProfileInput,
  User,
  UserProfile,
} from '../types/user';
import {
  Booking,
  BookingWithProperty,
  CreateBookingInput,
  UpdateBookingInput,
} from '../types/booking';
import {
  CreatePaymentInput,
  Payment,
  SandboxPaymentResponse,
} from '../types/payment';
import {
  CreatePropertyInput,
  Property,
  PropertyWithOwner,
  UpdatePropertyInput,
} from '../types/property';
import { Favorite, FavoriteWithProperty } from '../types/favorite';
import { CreateReviewInput, Review, ReviewWithUser } from '../types/review';
import { PaginatedResponse } from '../types/pagination';
import { PropertyFilters } from '../types/filters';
import {
  PropertyChatRequest,
  PropertyChatResponse,
  QuizAnswers,
  QuizRecommendationResponse,
  SimilarPropertiesRequest,
  SimilarPropertiesResponse,
} from '../types/ai';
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

// ─── Auth ───────────────────────────────────────────────────────────────────

export namespace AuthApi {
  export type RegisterBody = RegisterInput;
  export type RegisterResponse = ApiResponse<AuthResponse>;

  export type LoginBody = LoginInput;
  export type LoginResponse = ApiResponse<AuthResponse>;

  export type MeResponse = ApiResponse<User>;
}

// ─── Users ──────────────────────────────────────────────────────────────────

export namespace UsersApi {
  export type GetProfileResponse = ApiResponse<UserProfile>;
  export type UpdateProfileBody = UpdateProfileInput;
  export type UpdateProfileResponse = ApiResponse<UserProfile>;
}

// ─── Properties ───────────────────────────────────────────────────────────

export namespace PropertiesApi {
  export type ListQuery = PropertyFilters;
  export type ListResponse = ApiResponse<PaginatedResponse<Property>>;

  export type GetByIdResponse = ApiResponse<PropertyWithOwner>;
  export type CreateBody = CreatePropertyInput;
  export type CreateResponse = ApiResponse<Property>;
  export type UpdateBody = UpdatePropertyInput;
  export type UpdateResponse = ApiResponse<Property>;
  export type DeleteResponse = ApiResponse<{ id: string }>;

  export type UploadImagesBody = { images: string[] };
  export type UploadImagesResponse = ApiResponse<{ urls: string[] }>;
}

// ─── Bookings ───────────────────────────────────────────────────────────────

export namespace BookingsApi {
  export type ListResponse = ApiResponse<BookingWithProperty[]>;
  export type CreateBody = CreateBookingInput;
  export type CreateResponse = ApiResponse<Booking>;
  export type UpdateBody = UpdateBookingInput;
  export type UpdateResponse = ApiResponse<Booking>;
  export type CancelResponse = ApiResponse<Booking>;
}

// ─── Payments ───────────────────────────────────────────────────────────────

export namespace PaymentsApi {
  export type CreateBody = CreatePaymentInput;
  export type CreateResponse = ApiResponse<SandboxPaymentResponse>;
  export type GetByIdResponse = ApiResponse<Payment>;
  export type ConfirmBody = { paymentId: string; transactionId: string };
  export type ConfirmResponse = ApiResponse<Payment>;
}

// ─── Favorites ──────────────────────────────────────────────────────────────

export namespace FavoritesApi {
  export type ListResponse = ApiResponse<FavoriteWithProperty[]>;
  export type AddBody = { propertyId: string };
  export type AddResponse = ApiResponse<Favorite>;
  export type RemoveResponse = ApiResponse<{ propertyId: string }>;
}

// ─── Reviews ────────────────────────────────────────────────────────────────

export namespace ReviewsApi {
  export type ListByPropertyResponse = ApiResponse<ReviewWithUser[]>;
  export type CreateBody = CreateReviewInput;
  export type CreateResponse = ApiResponse<Review>;
}

// ─── Admin ──────────────────────────────────────────────────────────────────

export namespace AdminApi {
  export type VerifyBody = {
    propertyId: string;
    status: VerificationStatus;
    reason?: string;
  };
  export type VerifyResponse = ApiResponse<Property>;
  export type PendingListResponse = ApiResponse<PaginatedResponse<Property>>;
  export type StatsResponse = ApiResponse<{
    totalUsers: number;
    totalProperties: number;
    pendingVerifications: number;
    totalBookings: number;
  }>;
}

// ─── AI ─────────────────────────────────────────────────────────────────────

export namespace AIApi {
  export type QuizBody = QuizAnswers;
  export type QuizResponse = ApiResponse<QuizRecommendationResponse>;

  export type ChatBody = PropertyChatRequest;
  export type ChatResponse = ApiResponse<PropertyChatResponse>;

  export type SimilarBody = SimilarPropertiesRequest;
  export type SimilarResponse = ApiResponse<SimilarPropertiesResponse>;

  export type GenerateAgreementBody = { propertyId: string; renterId: string };
  export type GenerateAgreementResponse = ApiResponse<{ pdfUrl: string }>;
}

// ─── Route map (REST contract) ────────────────────────────────────────────

export const API_ROUTES = {
  AUTH: {
    REGISTER: 'POST /api/auth/register',
    LOGIN: 'POST /api/auth/login',
    ME: 'GET /api/auth/me',
    REFRESH: 'POST /api/auth/refresh',
  },
  USERS: {
    PROFILE: 'GET /api/users/profile',
    UPDATE_PROFILE: 'PATCH /api/users/profile',
  },
  PROPERTIES: {
    LIST: 'GET /api/properties',
    GET: 'GET /api/properties/:id',
    CREATE: 'POST /api/properties',
    UPDATE: 'PATCH /api/properties/:id',
    DELETE: 'DELETE /api/properties/:id',
    UPLOAD: 'POST /api/properties/:id/images',
    AGREEMENT: 'GET /api/properties/:id/agreement',
  },
  BOOKINGS: {
    LIST: 'GET /api/bookings',
    CREATE: 'POST /api/bookings',
    UPDATE: 'PATCH /api/bookings/:id',
    CANCEL: 'DELETE /api/bookings/:id',
  },
  PAYMENTS: {
    CREATE: 'POST /api/payments',
    GET: 'GET /api/payments/:id',
    CONFIRM: 'POST /api/payments/confirm',
  },
  FAVORITES: {
    LIST: 'GET /api/favorites',
    ADD: 'POST /api/favorites',
    REMOVE: 'DELETE /api/favorites/:propertyId',
  },
  REVIEWS: {
    LIST: 'GET /api/properties/:id/reviews',
    CREATE: 'POST /api/reviews',
  },
  ADMIN: {
    VERIFY: 'PATCH /api/admin/verify',
    PENDING: 'GET /api/admin/pending',
    STATS: 'GET /api/admin/stats',
  },
  AI: {
    QUIZ: 'POST /api/ai/quiz',
    CHAT: 'POST /api/ai/chat',
    SIMILAR: 'POST /api/ai/similar',
  },
} as const;
