"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.API_ROUTES = void 0;
// ─── Route map (REST contract) ────────────────────────────────────────────
exports.API_ROUTES = {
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
};
