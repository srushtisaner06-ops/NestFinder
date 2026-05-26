import { UserRole } from '../enums';
export interface User {
    id: string;
    email: string;
    name: string;
    phone: string | null;
    role: UserRole;
    avatarUrl: string | null;
    createdAt: string;
    updatedAt: string;
}
export interface UserProfile extends User {
    bio: string | null;
    city: string | null;
    preferences: Record<string, unknown> | null;
}
export interface RegisterInput {
    email: string;
    password: string;
    name: string;
    phone?: string;
    role: UserRole;
}
export interface LoginInput {
    email: string;
    password: string;
}
export interface AuthTokens {
    accessToken: string;
    refreshToken?: string;
}
export interface AuthResponse {
    user: User;
    tokens: AuthTokens;
}
export interface UpdateProfileInput {
    name?: string;
    phone?: string;
    bio?: string;
    city?: string;
    avatarUrl?: string;
    preferences?: Record<string, unknown>;
}
