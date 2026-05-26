import { Amenity, BHKType } from '../enums';
import { Property } from './property';
/** Onboarding quiz answers */
export interface QuizAnswers {
    budget: {
        min: number;
        max: number;
    };
    preferredCity: string;
    bhkType: BHKType;
    amenities: Amenity[];
    lifestyle: string[];
    commuteNeeds: string;
    petFriendly?: boolean;
    furnishedPreference?: string;
}
/** Stored AI recommendation record */
export interface AIRecommendation {
    id: string;
    userId: string;
    quizAnswers: QuizAnswers;
    propertyIds: string[];
    score: number;
    createdAt: string;
}
export interface QuizRecommendationResponse {
    recommendations: Property[];
    scores: Record<string, number>;
    summary: string;
}
/** Chat message in property assistant */
export interface ChatMessage {
    role: 'user' | 'assistant';
    content: string;
    timestamp: string;
}
export interface ChatHistory {
    id: string;
    userId: string;
    propertyId: string;
    messages: ChatMessage[];
    createdAt: string;
    updatedAt: string;
}
export interface PropertyChatRequest {
    propertyId: string;
    message: string;
}
export interface PropertyChatResponse {
    reply: string;
    propertyId: string;
}
export interface SimilarPropertiesRequest {
    propertyId: string;
    limit?: number;
}
export interface SimilarPropertiesResponse {
    properties: Property[];
    method: 'embedding' | 'tag_similarity' | 'vector';
}
