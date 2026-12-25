<div align="center">

<img src="https://raw.githubusercontent.com/ppiiyo/AgentForge44/main/public/logo.svg" alt="AgentForge44 Logo" width="160" />

# AgentForge44

> Self-hosted visual multi-agent orchestrator with hardened Docker sandboxes and one-click REST/WebSocket APIs

[![CI](https://github.com/ppiiyo/AgentForge44/actions/workflows/ci.yml/badge.svg)](https://github.com/ppiiyo/AgentForge44/actions/workflows/ci.yml)
[![License](https://img.shields.io/badge/license-Proprietary-red.svg)](./LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-19-149eca.svg)](https://react.dev/)

[Quick Start](#-quick-start-5-minutes) · [Pilot](#-pilot-program) · [Docs](./docs/REVIVAL_PLAN.md) · [RU](./README.ru.md) · [ZH](./README.zh.md)

</div>

---

## Why AgentForge44

Most agent demos stop before production. AgentForge44 is built for the jump:

| Capability | What you get |
|---|---|
| **Visual DAG canvas** | Design multi-agent graphs without rewriting backend glue |
| **Hardened Docker sandbox** | Run tool/code nodes with `cap-drop ALL`, read-only FS, tight limits |
| **One-click API** | Export a graph as versioned REST + WebSocket endpoints |
| **Resilience** | Retries, circuit breakers, provider fallback (OpenAI / Claude / Gemini / Ollama) |
| **Ops-ready** | OpenTelemetry, Prometheus, Grafana, Sentry hooks |

**License:** Proprietary. Production use requires a commercial license (see [LICENSE](./LICENSE)).

---

## 🚀 Quick Start (5 minutes)

```bash
# 1. Clone and install
git clone https://github.com/ppiiyo/AgentForge44.git
cd AgentForge44
cp .env.example .env
npm install

# 2. Generate secrets (≥32 chars each) and put them in .env
# JWT_SECRET=...
# ENCRYPTION_MASTER_KEY=...

# 3. Initialize database (SQLite by default — Postgres optional)
npm run db:migrate   # or: npm run db:push
npm run db:seed

# 4. Start the dev server
npm run dev
```

Open **http://localhost:5173** (or the port printed in the terminal). The first registered user becomes admin.

### Docker Compose (full stack)

```bash
cp .env.example .env
# fill JWT_SECRET + ENCRYPTION_MASTER_KEY
docker compose up --build -d
# app typically on http://localhost:3000 — check compose mapping
```

### Common commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Frontend + backend with hot reload |
| `npm run build` | Production build into `dist/` |
| `npm test` | Unit + integration tests |
| `npm run test:e2e` | Playwright end-to-end suite |
| `npm run test:load` | k6 load-test |
| `npm run lint` | ESLint + `tsc --noEmit` |
| `npm run db:studio` | Drizzle Studio |

Production deploy: [`docs/deployment.md`](./docs/deployment.md) (Docker, Kubernetes / Argo Rollouts, Terraform, observability).

---

## 🎯 Pilot program

We are running **30-day pilots** with AI agencies and internal AI teams.

- Scope, success criteria, and commercial options: **[`docs/PILOT_OFFER.md`](./docs/PILOT_OFFER.md)**
- Positioning / ICP: **[`docs/POSITIONING.md`](./docs/POSITIONING.md)**
- 12-week product plan: **[`docs/REVIVAL_PLAN.md`](./docs/REVIVAL_PLAN.md)**

**Contact for pilot:** see email in [LICENSE](./LICENSE) (`prodazzha44@gmail.com`).

> **Demo status:** A public hosted demo is being restored as part of Phase 0. Until then, use local Quick Start above. Do not rely on legacy `kostromai44.app` links.

---

## Documentation map

| Doc | Contents |
|-----|----------|
| [`docs/REVIVAL_PLAN.md`](./docs/REVIVAL_PLAN.md) | 12-week revival plan |
| [`docs/PHASE0_STATUS.md`](./docs/PHASE0_STATUS.md) | Current Phase 0 status |
| [`docs/PILOT_OFFER.md`](./docs/PILOT_OFFER.md) | Pilot commercial template |
| [`docs/POSITIONING.md`](./docs/POSITIONING.md) | Messaging + ICP |
| [`docs/TEMPLATES_PHASE1.md`](./docs/TEMPLATES_PHASE1.md) | Starter agent templates |
| [`docs/DEPENDENCY_UPGRADE_PLAN.md`](./docs/DEPENDENCY_UPGRADE_PLAN.md) | Staged Dependabot upgrades |
| [`docs/AI_LOUNGE_POST.md`](./docs/AI_LOUNGE_POST.md) | GTM post draft |
| [`docs/deployment.md`](./docs/deployment.md) | Production deployment |
| [`docs/security.md`](./docs/security.md) | Security notes |

---

## License

Proprietary — see [LICENSE](./LICENSE). All rights reserved.
