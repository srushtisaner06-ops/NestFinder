export interface Review {
    id: string;
    propertyId: string;
    userId: string;
    rating: number;
    comment: string;
    createdAt: string;
    updatedAt: string;
}
export interface ReviewWithUser extends Review {
    user: {
        id: string;
        name: string;
        avatarUrl: string | null;
    };
}
export interface CreateReviewInput {
    propertyId: string;
    rating: number;
    comment: string;
}
