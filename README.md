# NestFinder

🏠 Smart Real Estate Discovery Platform — property owners list homes, renters discover properties, and AI matches users based on preferences and budget.

AI-powered real estate rental platform — discover, compare, and book verified rental properties with smart recommendations.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | Next.js 15, TypeScript, Tailwind CSS, ShadCN-style UI, Zustand |
| Backend | Node.js, Express, TypeScript, Zod |
| Database | PostgreSQL, Prisma ORM |
| Auth | JWT + bcrypt |
| Maps | Leaflet + OpenStreetMap |
| AI | OpenAI API (with mock fallbacks) |
| Storage | Cloudinary |
| PDF | pdf-lib |

## Project Structure

```
├── packages/shared/    # Shared enums, types, API contracts (Day 1)
├── backend/            # REST API + Prisma
├── frontend/           # Next.js app
├── docker-compose.yml
└── ARCHITECTURE.md
```

## Quick Start

### Prerequisites

- Node.js 20+
- PostgreSQL 16+ (or Docker)

### 1. Install dependencies

```bash
cd packages/shared && npm install && npm run build
cd ../../backend && npm install
cd ../frontend && npm install
```

### 2. Configure environment

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env.local
```

Edit `backend/.env` with your `DATABASE_URL` and `JWT_SECRET`. Add `OPENAI_API_KEY` for live AI features.

### 3. Database setup

```bash
cd backend
npx prisma generate
npx prisma db push
npm run db:seed
```

### 4. Run development servers

From project root:

```bash
npm install
npm run dev
```

- Frontend: http://localhost:3000
- API: http://localhost:4000/api
- Health: http://localhost:4000/api/health

### Docker (full stack)

```bash
docker compose up -d
# Seed after first run:
docker compose exec backend npx tsx prisma/seed.ts
```

## Demo Accounts

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@nestfinder.com | Password123! |
| Owner | owner1@nestfinder.com | Password123! |
| Renter | renter@nestfinder.com | Password123! |

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/auth/register` | Register |
| POST | `/api/auth/login` | Login |
| GET | `/api/properties` | List (filters, pagination) |
| GET | `/api/properties/:id` | Detail |
| POST | `/api/bookings` | Schedule visit |
| GET/POST | `/api/favorites` | Saved properties |
| POST | `/api/payments` | Sandbox payment |
| PATCH | `/api/admin/verify` | Admin verification |
| POST | `/api/ai/quiz` | AI recommendations |
| POST | `/api/ai/chat` | Property chatbot |
| POST | `/api/ai/similar` | Similar listings |

Full contracts: `packages/shared/src/contracts/api.ts`

## Features

- Property search with debounced filters and infinite scroll
- AI onboarding quiz → personalized recommendations
- Property-specific chatbot assistant
- Similar property engine (tag similarity)
- Leaflet maps with OpenStreetMap
- Visit booking scheduling
- Favorites with optimistic UI
- Admin listing verification dashboard
- Owner dashboard
- Rental agreement PDF generation
- Sandbox payment flow
- Dark mode support

## Developer Split

- **Developer 1 (Platform):** `backend/` — auth, CRUD, bookings, payments, admin, Docker, seed
- **Developer 2 (Discovery):** `frontend/` — UI, AI quiz/chat, maps, Zustand, search/filters

Shared contracts in `packages/shared/` must be updated first for any schema/API changes.

## License

MIT
