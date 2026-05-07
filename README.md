# AOneAll — The Operating System of Smart Cities

> A unified AI-powered smart city ecosystem for New Alamein City, Egypt.
> One platform. Every city service. Real-time intelligence.

## Architecture

| App | Tech | Port |
|---|---|---|
| Customer App | Expo React Native | — |
| Provider App | Expo React Native | — |
| Supplier App | Expo React Native | — |
| Admin Dashboard | React + Vite | 5173 |
| API Gateway | NestJS | 3000 |
| Auth Service | NestJS | 3001 |
| Transport Service | NestJS | 3003 |
| Restaurant Service | NestJS | 3004 |
| Recommendation Engine | FastAPI (Python) | 8001 |
| Chatbot Engine | FastAPI (Python) | 8006 |

## Quick Start

```bash
# 1. Clone and bootstrap
git clone <repo>
cd aoneall
./scripts/setup/bootstrap.sh

# 2. Fill in environment variables
# Edit .env with your API keys

# 3. Start all services
pnpm dev

# 4. Start specific service
pnpm turbo dev --filter=@aoneall/customer-app
pnpm turbo dev --filter=@aoneall/super-admin-dashboard
```

## Repository Structure

```
aoneall/
├── apps/                  # Frontend applications
│   ├── customer-app/      # Expo — Customer mobile app
│   ├── provider-app/      # Expo — Provider mobile app
│   ├── supplier-app/      # Expo — Supplier mobile app
│   └── super-admin-dashboard/ # React — City operations dashboard
├── backend/
│   ├── api-gateway/       # API Gateway + routing
│   └── services/          # NestJS microservices
├── ai-services/           # Python FastAPI AI services
├── packages/              # Shared packages
├── database/              # Prisma schema + migrations
├── infrastructure/        # Docker, Kubernetes, Terraform
├── .github/               # GitHub Actions CI/CD
└── docs/                  # Architecture documentation
```

## Commit Convention

```
feat(transport): add real-time driver location tracking
fix(auth): resolve JWT refresh token rotation bug
ui(customer-app): redesign city hub home screen
ai(recommendation): upgrade to LightFM collaborative filtering
db(migrations): add restaurant embedding column
```

## Branch Strategy

```
main       ← Production (2 approvals required)
develop    ← Integration (auto-deploys to staging)
feature/*  ← Feature branches
fix/*      ← Bug fix branches
release/*  ← Release preparation
```

## Team

Built by the AOneAll Engineering Team.
