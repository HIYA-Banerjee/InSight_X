<h1 align="center">
  <img src="docs/assets/logo.png" width="80" alt="InsightX AI Logo" /><br/>
  InsightX AI
</h1>

<p align="center">
  <strong>Enterprise Decision Intelligence Platform</strong><br/>
  Transform enterprise data into strategic business insights with AI, ML, and interactive dashboards.
</p>

<p align="center">
  <img alt="License" src="https://img.shields.io/badge/license-MIT-blue.svg" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5.0-3178c6?logo=typescript&logoColor=white" />
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-15-000?logo=next.js" />
  <img alt="NestJS" src="https://img.shields.io/badge/NestJS-10-e0234e?logo=nestjs&logoColor=white" />
  <img alt="FastAPI" src="https://img.shields.io/badge/FastAPI-0.111-009688?logo=fastapi&logoColor=white" />
  <img alt="Docker" src="https://img.shields.io/badge/Docker-ready-2496ed?logo=docker&logoColor=white" />
</p>

---

## Overview

InsightX AI is a production-grade **Decision Intelligence Platform** that enables enterprise organizations to:

- **Connect** multiple data sources (PostgreSQL, MySQL, MongoDB, REST APIs, CSV)
- **Analyze** business KPIs across revenue, sales, marketing, and customer metrics
- **Query** data in plain English with our AI assistant (NL → SQL → Chart)
- **Forecast** revenue, churn, demand, and inventory using ML models
- **Detect** anomalies in real-time across all business metrics
- **Generate** executive reports as PDF, PowerPoint, and email summaries

---

## Architecture

```
InsightX AI (Turborepo Monorepo)
├── apps/
│   ├── frontend/      # Next.js 15 · TypeScript · TailwindCSS · Shadcn UI
│   ├── backend/       # NestJS · Prisma · PostgreSQL · Redis
│   └── ai-service/    # FastAPI · LangChain · OpenAI · XGBoost · Prophet
└── packages/
    ├── shared-types/  # TypeScript type definitions shared across apps
    └── shared-ui/     # Reusable UI components (Phase 3+)
```

## Tech Stack

| Layer          | Technology                                         |
|----------------|---------------------------------------------------|
| Frontend       | Next.js 15, React 18, TypeScript, TailwindCSS, Shadcn UI, Framer Motion, Recharts, D3 |
| Backend        | NestJS 10, TypeScript, Prisma ORM, PostgreSQL 16, Redis 7 |
| AI/ML Service  | FastAPI, Python 3.12, LangChain, OpenAI GPT-4o, XGBoost, Prophet, Scikit-learn |
| Infrastructure | Docker, Docker Compose, GitHub Actions CI/CD |

---

## Quick Start

### Prerequisites

- [Node.js 20+](https://nodejs.org/)
- [pnpm 9+](https://pnpm.io/)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/)
- [Python 3.12+](https://python.org/) (for AI service local dev)

### 1. Clone and install

```bash
git clone https://github.com/your-org/insightx-ai.git
cd insightx-ai
pnpm install
```

### 2. Configure environment

```bash
cp .env.example .env
# Edit .env and fill in required values
```

### 3. Start infrastructure (PostgreSQL + Redis)

```bash
docker-compose up postgres redis -d
```

### 4. Run database migrations

```bash
cd apps/backend
npx prisma migrate dev
```

### 5. Start all services

```bash
# From monorepo root
pnpm dev
```

| Service      | URL                          |
|--------------|------------------------------|
| Frontend     | http://localhost:3000        |
| Backend API  | http://localhost:4000        |
| Swagger Docs | http://localhost:4000/api/docs |
| AI Service   | http://localhost:8000        |
| AI Docs      | http://localhost:8000/docs   |

### 6. Or run everything with Docker

```bash
docker-compose up --build
```

---

## Development Phases

| Phase | Feature                       | Status      |
|-------|-------------------------------|-------------|
| 1     | Monorepo Setup + Landing UI   | ✅ Complete |
| 2     | Authentication (JWT, OAuth)   | 🔲 Planned  |
| 3     | Executive Dashboard           | 🔲 Planned  |
| 4     | Data Connectors               | 🔲 Planned  |
| 5     | AI Assistant (NL Query)       | 🔲 Planned  |
| 6     | Predictive Analytics          | 🔲 Planned  |
| 7     | Anomaly Detection             | 🔲 Planned  |
| 8     | AI Report Generator           | 🔲 Planned  |
| 9     | Production Features           | 🔲 Planned  |
| 10    | Docker + CI/CD Deployment     | 🔲 Planned  |

---

## Project Structure

```
apps/
  backend/
    src/
      auth/              # JWT, OAuth, guards (Phase 2)
      users/             # User management
      dashboard/         # KPI & analytics endpoints
      connectors/        # Data source adapters
      forecasting/       # ML forecast endpoints
      anomaly/           # Anomaly detection
      reports/           # Report generation
    prisma/
      schema.prisma      # Database schema
  frontend/
    src/
      app/               # Next.js App Router pages
        (auth)/          # Login, register routes
        dashboard/       # Main application shell
      components/
        ui/              # Base UI components (Button, Input, etc.)
        landing/         # Landing page components
        dashboard/       # Dashboard components (sidebar, topbar)
        auth/            # Auth forms
      lib/               # Utilities, API client
  ai-service/
    app/
      routers/           # FastAPI route handlers (Phase 5+)
      services/          # Business logic (LangChain, ML)
      models/            # Pydantic schemas
packages/
  shared-types/          # Shared TypeScript interfaces
  shared-ui/             # Shared React components (Phase 3+)
infra/
  postgres/              # DB init scripts
.github/
  workflows/
    ci.yml               # GitHub Actions CI pipeline
```

---

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feat/your-feature`
3. Commit with conventional commits: `git commit -m "feat(scope): description"`
4. Push and open a PR against `develop`

---

## License

MIT © InsightX AI
