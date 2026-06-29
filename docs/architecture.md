# Muhiim Plus — System Architecture

## Overview

Muhiim Plus is a monorepo business hub covering two operational domains:

| Domain | Description |
|---|---|
| **Betting Cash Agent** | Manage deposits/withdrawals for betting platform customers with commission tracking |
| **Construction Management** | Track projects, milestones, material orders, expenses, invoices, and workers |

---

## System Architecture

```
                        Internet
                           │
                    ┌──────▼───────┐
                    │   Nginx      │  :443 (TLS termination)
                    └──┬───────┬───┘
            /api/*     │       │   /
        ┌──────────────┘       └──────────────────┐
┌───────▼──────────┐               ┌──────────────▼──────┐
│   NestJS API     │               │   Next.js 15 App    │
│   :5000          │               │   :3000             │
│   /api/v1        │               │   App Router + RSC  │
└───────┬──────────┘               └─────────────────────┘
        │  Prisma ORM
        │
┌───────▼──────────┐    ┌─────────────────┐
│   PostgreSQL 16  │    │   Redis (opt.)  │
│   :5432          │    │   Session cache │
│   pgdata volume  │    │   Job queue     │
└──────────────────┘    └─────────────────┘
```

---

## Tech Stack

### Backend
| Layer | Technology |
|---|---|
| Framework | NestJS 10 (TypeScript) |
| ORM | Prisma 5 |
| Database | PostgreSQL 16 |
| Auth | JWT (12h access + 7d refresh tokens) |
| Validation | class-validator + class-transformer |
| API Docs | Swagger / OpenAPI 3 |
| Container | Docker + Docker Compose |

### Frontend
| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| UI Library | Shadcn UI + Tailwind CSS |
| State | Zustand |
| Forms | React Hook Form + Zod |
| HTTP Client | Axios (with JWT interceptor) |
| Charts | Recharts |
| Language | TypeScript |

---

## Module Map

### Backend Modules

```
src/
├── auth/            JWT login, register, refresh, logout
├── users/           User CRUD (admin only)
├── customers/       Customer search, soft-delete, platform account linking
├── platforms/       Betting platform registry
├── agent/
│   ├── deposits/    5% commission — PENDING → COMPLETED workflow
│   └── withdrawals/ 2% commission — same workflow
├── construction/
│   ├── projects/    Project CRUD, status transitions
│   ├── milestones/  Per-project milestone tracking
│   ├── materials/   Material order tracking per project
│   ├── expenses/    Categorised expense recording
│   ├── invoices/    Client invoice lifecycle
│   ├── workers/     Worker registry with trade + daily rate
│   └── suppliers/   Supplier directory
├── reports/         Aggregated summaries, daily series, CSV export
├── audit-logs/      Immutable action log (admin-only read)
├── notifications/   Alerts for large transactions, milestones, invoices
├── settings/        Commission rates, system config key-value store
├── prisma/          PrismaService singleton
└── common/
    ├── decorators/  @Roles(), @CurrentUser()
    ├── filters/     Global exception filter
    ├── guards/      JwtAuthGuard, RolesGuard
    ├── interceptors/ Response transform, logging
    └── pipes/       ParseCuidPipe, ParseDatePipe
```

### Frontend Pages (App Router)

```
app/
├── (auth)/
│   ├── login/
│   └── register/
└── (dashboard)/          Protected layout with sidebar
    ├── page.tsx           Overview dashboard
    ├── customers/         List + profile + platform accounts
    ├── platforms/         Platform registry (admin)
    ├── deposits/          New deposit + status management
    ├── withdrawals/       New withdrawal + status management
    ├── construction/
    │   ├── projects/      Project list + detail + milestones
    │   └── workers/       Worker registry + work logs
    ├── reports/           Charts, daily series, CSV export
    └── settings/          Commission rates, system config (admin)
```

---

## Commission Logic

Rates are read from the `CommissionSetting` table (most recent effective row),
but **stored on every transaction** so historical records stay correct.

```
Deposit  $100: commission = $5.00 → customer pays $105.00, platform credited $100
Withdrawal $100: commission = $2.00 → platform debited $100, customer receives $98
```

Completed transactions are immutable — corrections are new entries (audit integrity).

---

## Role Matrix

| Action | SUPER_ADMIN | ADMIN | AGENT | VIEWER |
|---|:---:|:---:|:---:|:---:|
| Create deposit / withdrawal | ✓ | ✓ | ✓ | — |
| Complete / cancel transaction | ✓ | ✓ | ✓ | — |
| Manage customers & platforms | ✓ | ✓ | ✓ | — |
| Manage construction data | ✓ | ✓ | ✓ | — |
| View reports | ✓ | ✓ | ✓ | ✓ |
| View audit logs | ✓ | ✓ | — | — |
| Manage users | ✓ | ✓ | — | — |
| Change commission rates | ✓ | ✓ | — | — |
| System settings | ✓ | — | — | — |

---

## Key API Routes

### Auth
```
POST /api/v1/auth/register
POST /api/v1/auth/login        → { accessToken, refreshToken }
POST /api/v1/auth/refresh
POST /api/v1/auth/logout
```

### Agent
```
GET  /api/v1/customers?search=
POST /api/v1/customers
GET  /api/v1/customers/:id
POST /api/v1/customers/:id/accounts
POST /api/v1/deposits
PATCH /api/v1/deposits/:id/status
POST /api/v1/withdrawals
PATCH /api/v1/withdrawals/:id/status
```

### Construction
```
GET  /api/v1/construction/projects
POST /api/v1/construction/projects
GET  /api/v1/construction/projects/:id
POST /api/v1/construction/projects/:id/milestones
POST /api/v1/construction/projects/:id/expenses
POST /api/v1/construction/projects/:id/materials
POST /api/v1/construction/projects/:id/invoices
GET  /api/v1/construction/workers
POST /api/v1/construction/workers
POST /api/v1/construction/workers/:id/worklogs
```

### Reports
```
GET /api/v1/reports/summary?from=&to=
GET /api/v1/reports/by-platform
GET /api/v1/reports/daily?days=30
GET /api/v1/reports/export.csv?from=&to=
GET /api/v1/reports/construction/summary?projectId=
```

---

## Docker Compose Services

```yaml
services:
  postgres:   PostgreSQL 16 — pgdata volume
  backend:    NestJS — depends on postgres
  frontend:   Next.js — depends on backend
  nginx:      Reverse proxy — :80/:443
```

Migrations run automatically on backend start via `prisma migrate deploy`.
