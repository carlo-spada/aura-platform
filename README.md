# AURA Platform - Unified Monorepo

> AI-powered career companion platform that guides every person toward work that truly fits them

## 🏗️ Architecture

This is a monorepo containing:
- **Frontend** (React + Vite, managed via Lovable)
- **Microservices** (Node.js, Python, Go)
- **Shared packages** (Types, Utils, Database schemas)

## 🚀 Quick Start

### Prerequisites
- Node.js >= 18
- PNPM >= 8
- Python 3.11+ (for AI services)
- Docker (optional, for local development)

### Setup

```bash
# Install dependencies
pnpm install

# Set up environment variables
cp .env.example .env

# Run all services in development
pnpm dev

# Or run specific services
pnpm dev:frontend  # Frontend only
pnpm dev:api      # Core API only
```

## 📁 Structure

```
aura-platform/
├── frontend/           # Lovable-managed React app
├── services/          # Backend microservices
│   ├── core-api/     # Main API gateway
│   ├── ai-engine/    # AI matching service
│   ├── career-coach/ # Conversational AI
│   └── ...
├── shared/           # Shared code
│   ├── database/    # Migrations & schemas
│   ├── types/       # TypeScript definitions
│   └── utils/       # Common utilities
└── infrastructure/   # Deployment configs
```

## 🛠️ Development

```bash
# Frontend development (with Lovable)
cd frontend
pnpm dev

# Backend development
cd services/core-api
pnpm dev

# Run tests
pnpm test

# Build for production
pnpm build
```

## 🚢 Deployment

- **Frontend**: Deployed via Lovable Cloud / Vercel
- **APIs**: Deployed as serverless functions (Vercel) or containers (Railway/Fly.io)
- **Database**: Supabase (PostgreSQL + pgvector)

## 📚 Documentation

- [Architecture](./docs/ARCHITECTURE.md)
- [API Reference](./docs/API.md)
- [Contributing](./docs/CONTRIBUTING.md)
- [AURA Manifesto](./AURA_MANIFESTO.md)

## 📄 License

MIT © Carlo Spada