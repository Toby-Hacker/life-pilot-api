# Life Pilot API

Backend MVP for an AI-assisted life planning system built with Node.js, TypeScript, Express, TypeORM, PostgreSQL, Zod, JWT, and OpenAI.

## Core Flow

`Goal -> Breakdown -> Daily Plan -> Task Execution -> Daily Reflection -> Weekly Review`

## Setup

1. Install dependencies:
   `npm install`
2. Create `.env` from `.env.example`.
3. Start PostgreSQL and optionally Redis.
4. Run migrations:
   `npm run migration:run`
5. Seed demo data:
   `npm run seed`
6. Start the API:
   `npm run dev`

The server runs on `http://localhost:4000` and the API root is `http://localhost:4000/api`.

## Demo Account

After `npm run seed`:

- Email: `demo@lifepilot.app`
- Password: `Password123`

## Main Endpoints

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/goals`
- `POST /api/goals/:id/breakdown`
- `GET /api/tasks`
- `POST /api/day-plans/generate`
- `POST /api/coach/messages`
- `POST /api/checkins`
- `POST /api/reviews/weekly/generate`

## Environment Notes

- `DATABASE_URL` is the primary database connection setting.
- `DB_SYNCHRONIZE` should stay `false` outside throwaway local development.
- `OPENAI_API_KEY` is only required for AI-backed endpoints.

## Verification

- Type-check: `npm run lint`
- Build: `npm run build`

## API Collection

Import [postman/life-pilot-api.postman_collection.json](/mnt/c/Users/Amzath/Documents/Training/life-pilot-api/postman/life-pilot-api.postman_collection.json) into Postman or Bruno-compatible tools.
