# NestFinder Architecture

## Overview

NestFinder is a monorepo AI-powered rental platform with three deployable units:

```
nestfinder/
├── packages/shared/     # Day-1 contracts: enums, types, API routes
├── backend/             # Express + Prisma REST API
├── frontend/            # Next.js 15 App Router UI
└── docker-compose.yml
```

## Day 1 Foundation (Developer Contract Layer)

Before feature code, `packages/shared` defines:

| Layer | Location | Purpose |
|-------|----------|---------|
| Enums | `src/enums/` | PropertyType, BHKType, roles, statuses |
| Domain types | `src/types/` | Property, User, Booking, AI models |
| API contracts | `src/contracts/api.ts` | Request/response shapes + `API_ROUTES` |
| Constants | `src/constants/` | Pagination, quiz config, amenity lists |

Both frontend and backend import `@nestfinder/shared` so contracts stay in sync.

## Backend (MVC + Services)

```
backend/src/
├── config/          # env, Prisma client
├── controllers/     # HTTP handlers (thin)
├── services/        # Business logic
├── middleware/      # auth, errors
├── validators/      # Zod schemas
├── routes/          # REST route map
└── utils/           # mappers, apiResponse
```

**Auth flow:** JWT in `Authorization: Bearer` header → `authenticate` middleware → role `authorize()`.

**Property flow:** Zod validation → `PropertyService` → Prisma → `mapProperty()` to shared types.

## Frontend (Feature-based)

```
frontend/src/
├── app/             # Next.js pages (App Router)
├── components/      # UI, layout, property, ai, map
├── stores/          # Zustand (auth, properties)
└── lib/             # api client, mock data, utils
```

**State:** Zustand with persist for auth; property store handles filters, pagination, infinite scroll.

**API layer:** `lib/api.ts` wraps fetch with token + `ApiResponse<T>` typing.

## AI Architecture

| Feature | Endpoint | Strategy |
|---------|----------|----------|
| Quiz recommendations | `POST /api/ai/quiz` | Rule-based scoring + optional OpenAI summary |
| Property chatbot | `POST /api/ai/chat` | Listing context → GPT-4o-mini (mock fallback) |
| Similar properties | `POST /api/ai/similar` | Tag/price/area similarity scoring |

## Database (Prisma)

Models: `User`, `Property`, `Booking`, `Favorite`, `Payment`, `Review`, `ChatHistory`, `AIRecommendation`.

Property includes full schema: geo, amenities[], images[], verification, AI summary, embeddings array for future vector search.

## Deployment

- **Docker Compose:** PostgreSQL + API + Next.js
- **Env:** See `.env.example`, `backend/.env.example`, `frontend/.env.example`

## Role-Based Access

| Role | Capabilities |
|------|-------------|
| RENTER | Browse, book, favorite, AI quiz, chat |
| OWNER | CRUD own listings, view bookings |
| ADMIN | Verify/reject listings, platform stats |
