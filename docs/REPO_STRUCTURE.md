# Frontend Structure (`apps/web`)

## Source Directory

```text
src/
│
├── app/                         # Next.js App Router Pages
│   │
│   ├── (marketing)/            # Landing, Pricing, Features, Docs
│   ├── login/                  # Login page
│   ├── register/               # Registration page
│   ├── dashboard/              # Dashboard pages
│   ├── analysis/               # Query analysis pages
│   ├── projects/               # Project management pages
│   ├── reports/                # Reports pages
│   ├── teams/                  # Team management pages
│   └── settings/               # Settings pages
│
├── features/                    # Business Features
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
│   ├── ui/                     # Buttons, Inputs, Modals, Tables
│   ├── layout/                 # Header, Sidebar, Footer
│   └── shared/                 # Reusable business components
│
├── lib/                        # Axios, React Query, Helpers
│
├── hooks/                      # Global reusable hooks
│
├── providers/                  # React Providers
│
├── types/                      # Global TS types
│
├── constants/                  # Constants & Enums
│
└── styles/                     # Global styles
```

---

# Feature Structure

Every feature owns its:

* API calls
* Components
* Hooks
* State management
* Validation
* Types
* Utilities

This keeps the code organized and scalable.

---

# Example: Analysis Feature

```text
features/
└── analysis/
    │
    ├── api/
    │   └── analysisApi.ts
    │
    ├── components/
    │   ├── QueryInput.tsx
    │   ├── QueryResult.tsx
    │   ├── QueryStats.tsx
    │   └── RecommendationCard.tsx
    │
    ├── hooks/
    │   ├── useAnalyzeQuery.ts
    │   └── useAnalysisHistory.ts
    │
    ├── store/
    │   └── analysisStore.ts
    │
    ├── schemas/
    │   └── analysisSchema.ts
    │
    ├── types/
    │   └── analysis.types.ts
    │
    ├── utils/
    │   └── scoreCalculator.ts
    │
    └── index.ts
```

---

# Feature Responsibilities

## auth

Responsible for:

* Login
* Registration
* Forgot Password
* Reset Password
* JWT Authentication
* User Session

Example Components:

```text
auth/
├── api/
├── components/
│   ├── LoginForm.tsx
│   └── RegisterForm.tsx
├── hooks/
├── schemas/
└── types/
```

---

## dashboard

Responsible for:

* Dashboard Overview
* Statistics Cards
* Recent Analyses
* Project Summary
* Team Activity

Example Components:

```text
dashboard/
├── DashboardStats.tsx
├── RecentQueries.tsx
├── ActivityFeed.tsx
└── PerformanceCharts.tsx
```

---

## projects

Responsible for:

* Create Project
* Edit Project
* Delete Project
* Database Connection
* Project Members

Example Components:

```text
projects/
├── ProjectTable.tsx
├── CreateProjectModal.tsx
├── ProjectCard.tsx
└── DatabaseConnectionForm.tsx
```

---

## analysis

Responsible for:

* SQL Query Input
* Query Analysis
* Execution Plan Visualization
* Performance Score
* Query History

Example Components:

```text
analysis/
├── QueryInput.tsx
├── QueryResult.tsx
├── QueryStats.tsx
└── RecommendationCard.tsx
```

---

## recommendations

Responsible for:

* Missing Index Suggestions
* Optimization Suggestions
* Query Improvement Tips
* Performance Insights

Example Components:

```text
recommendations/
├── RecommendationList.tsx
├── RecommendationCard.tsx
└── OptimizationSummary.tsx
```

---

## reports

Responsible for:

* Report Generation
* Export PDF
* Export CSV
* Historical Reports
* Analytics Charts

Example Components:

```text
reports/
├── ReportTable.tsx
├── ExportButton.tsx
├── TrendChart.tsx
└── ReportFilters.tsx
```

---

## teams

Responsible for:

* Team Creation
* Invite Members
* Role Management
* Team Activity

Example Components:

```text
teams/
├── TeamTable.tsx
├── InviteMemberModal.tsx
├── TeamMembers.tsx
└── RoleSelector.tsx
```

---

## settings

Responsible for:

* Profile Settings
* Workspace Settings
* Notification Settings
* API Keys
* Billing Settings

Example Components:

```text
settings/
├── ProfileForm.tsx
├── NotificationSettings.tsx
├── ApiKeys.tsx
└── BillingSettings.tsx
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
├── shared/                     # Shared services & types
│
├── middleware/                 # Auth & validation middleware
│
├── config/                     # Environment configuration
│
├── jobs/                       # BullMQ background jobs
│
├── cache/                      # Redis caching logic
│
├── database/                   # Prisma & PostgreSQL setup
│
├── utils/                      # Shared utilities
│
└── app.ts
```

---

# Backend Module Structure

Every module follows:

```text
modules/
└── analysis/
    │
    ├── analysis.controller.ts
    ├── analysis.service.ts
    ├── analysis.repository.ts
    ├── analysis.routes.ts
    ├── analysis.validator.ts
    └── analysis.types.ts
```

---

# Backend Module Responsibilities

## auth

* Login
* Register
* Refresh Token
* JWT Management
* Password Reset

---

## users

* User Profile
* User Preferences
* User Management

---

## projects

* Project CRUD
* Database Connection Storage
* Project Permissions

---

## analysis

* Query Parsing
* EXPLAIN Execution
* Query Metrics
* Query Scoring
* Analysis History

---

## recommendations

* Missing Index Detection
* Optimization Engine
* Recommendation Generation

---

## reports

* Report Generation
* Export Services
* Historical Analytics

---

## teams

* Team CRUD
* Member Management
* Roles & Permissions

---

## settings

* Workspace Settings
* Notification Settings
* Billing Preferences

---

# Architecture Philosophy

### Frontend

* Feature-Based Architecture
* Next.js App Router
* React Query
* Zustand
* TypeScript
* Zod Validation
* Reusable Components

### Backend

* Modular Architecture
* Controller → Service → Repository Pattern
* PostgreSQL
* Redis
* BullMQ
* JWT Authentication
* TypeScript
* SaaS-Ready Scalability
