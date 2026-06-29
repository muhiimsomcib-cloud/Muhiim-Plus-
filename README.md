# Muhiim Plus

Business Hub for Muhiimsom — two integrated operational domains in a single monorepo.

## Domains

| Domain | Description |
|---|---|
| **Betting Cash Agent** | Manage customer deposits (5% commission) and withdrawals (2% commission) across multiple betting platforms |
| **Construction Management** | Track projects, milestones, material orders, expenses, client invoices, and worker attendance |

## Repository Structure

```
muhiim-plus/
├── backend/              NestJS 10 + Prisma + PostgreSQL
│   ├── prisma/
│   │   └── schema.prisma
│   └── src/
│       ├── agent/        deposits, withdrawals
│       ├── construction/ projects, workers, suppliers, …
│       ├── auth/
│       ├── reports/
│       ├── audit-logs/
│       ├── notifications/
│       └── settings/
├── frontend/             Next.js 15 App Router + Shadcn UI
│   ├── app/
│   ├── components/
│   ├── lib/
│   └── types/
├── docs/
│   ├── architecture.md   System design + role matrix + API routes
│   └── er-diagram.md     Mermaid ER diagram + table summary
├── docker-compose.yml
├── nginx.conf
└── .env.example
```

## Quick Start (Docker)

```bash
cp .env.example .env
# Fill in JWT_SECRET, JWT_REFRESH_SECRET, POSTGRES_PASSWORD

docker compose up --build
# API:      http://localhost/api/v1
# Docs:     http://localhost/api/docs
# Frontend: http://localhost/
```

## Quick Start (Local Dev)

```bash
# Backend
cd backend
npm install
cp ../.env.example .env   # set DATABASE_URL to your local Postgres
npx prisma migrate dev --name init
npm run start:dev          # http://localhost:5000/api/v1

# Frontend (new terminal)
cd frontend
npm install
npm run dev                # http://localhost:3000
```

## Docs

- [Architecture & API Routes](docs/architecture.md)
- [ER Diagram & Table Summary](docs/er-diagram.md)
- [Prisma Schema](backend/prisma/schema.prisma)
