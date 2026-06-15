# Frontend Structure (`apps/web`)

## Source Directory

```text
src/
│
├── app/
│   │
│   ├── (marketing)/            # Landing pages
│   ├── login/                  # Authentication pages
│   ├── register/               # User registration
│   ├── dashboard/              # Dashboard pages
│   ├── analysis/               # Query analysis pages
│   ├── projects/               # Project management pages
│   ├── reports/                # Reports pages
│   ├── teams/                  # Team management pages
│   └── settings/               # User & project settings
│
├── features/
│   │
│   ├── auth/
│   ├── dashboard/
│   ├── projects/
│   ├── analysis/
│   ├── recommendations/
│   ├── reports/
│   ├── teams/
│   └── settings/
│
├── components/
│   │
│   ├── ui/                     # Reusable UI components
│   ├── layout/                 # Layout components
│   └── shared/                 # Shared components
│
├── lib/                        # Utility libraries
│
├── hooks/                      # Global custom hooks
│
├── services/                   # API service layer
│
├── types/                      # Global TypeScript types
│
└── constants/                  # Application constants
```

---

# Feature-Based Architecture Example

## Analysis Feature

```text
features/
└── analysis/
    │
    ├── api/                    # API calls
    ├── components/             # Feature components
    ├── hooks/                  # Feature hooks
    ├── store/                  # Zustand/Redux store
    ├── schemas/                # Zod schemas
    ├── types/                  # Feature types
    ├── utils/                  # Utility functions
    └── index.ts                # Public exports
```

---

# Backend Structure (`apps/api`)

## Source Directory

```text
src/
│
├── modules/
│   │
│   ├── auth/
│   ├── users/
│   ├── projects/
│   ├── analysis/
│   ├── recommendations/
│   ├── reports/
│   ├── teams/
│   └── settings/
│
├── shared/                     # Shared services/types
│
├── middleware/                 # Express middleware
│
├── config/                     # Environment configs
│
├── jobs/                       # BullMQ jobs
│
├── cache/                      # Redis logic
│
├── database/                   # Prisma/DB setup
│
├── utils/                      # Shared utilities
│
└── app.ts                      # Express entry point
```

---

# Backend Module Architecture Example

## Analysis Module

```text
modules/
└── analysis/
    │
    ├── analysis.controller.ts   # Request handlers
    ├── analysis.service.ts      # Business logic
    ├── analysis.repository.ts   # Database layer
    ├── analysis.routes.ts       # Route definitions
    ├── analysis.validator.ts    # Zod/Joi validation
    └── analysis.types.ts        # Module types
```

---

# Architecture Philosophy

### Frontend

* Feature-based architecture
* Next.js App Router
* Server Components where possible
* React Query for server state
* Zustand for client state
* Zod for validation
* TypeScript everywhere

### Backend

* Modular architecture
* Controller → Service → Repository pattern
* PostgreSQL as primary database
* Redis for caching
* BullMQ for background jobs
* JWT authentication
* TypeScript everywhere
* Scalable SaaS-ready structure

```
```
