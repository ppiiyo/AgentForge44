<div align="center">

<img src="https://raw.githubusercontent.com/ppiiyo/AgentForge44/main/public/logo.svg" alt="AgentForge44 Logo" width="160" />

# AgentForge44 (KostromAi44)

### Self-hosted visual multi-agent orchestrator

Design agent graphs on a canvas, run tools in **hardened Docker sandboxes**, ship **REST / WebSocket APIs** in minutes.

[![CI](https://github.com/ppiiyo/AgentForge44/actions/workflows/ci.yml/badge.svg)](https://github.com/ppiiyo/AgentForge44/actions/workflows/ci.yml)
[![License: Proprietary](https://img.shields.io/badge/license-Proprietary-red.svg)](./LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue.svg)](https://www.typescriptlang.org/)
[![React 19](https://img.shields.io/badge/React-19-61DAFB.svg)](https://react.dev/)

**Languages:** [English](README.md) · [Русский](README.ru.md) · [简体中文](README.zh.md)

</div>

---

## Important

- **License:** Proprietary ([LICENSE](./LICENSE)). **Not** MIT. Production use requires a commercial license.
- **Public demo:** being restored. Do **not** use legacy `kostromai44.app` / `docs.kostromai44.app` links.
- **30-day pilots:** [docs/PILOT_OFFER.md](./docs/PILOT_OFFER.md) · email in LICENSE (`prodazzha44@gmail.com`).
- **Product plan:** [docs/REVIVAL_PLAN.md](./docs/REVIVAL_PLAN.md)

---

## Why AgentForge44

| Challenge | AgentForge44 |
|---|---|
| No-code tools struggle with complex branches + code | Canvas + code nodes in Docker sandbox |
| Frameworks need weeks of backend glue | Graph → REST/WS API |
| SaaS lock-in / data risk | Self-hosted |
| Unsafe code execution | `cap-drop ALL`, read-only FS, resource limits |

---

## Quick start

### Docker Compose

```bash
git clone https://github.com/ppiiyo/AgentForge44.git
cd AgentForge44
cp .env.example .env
# Set JWT_SECRET and ENCRYPTION_MASTER_KEY (≥32 chars)
docker compose up -d --build
# Typically http://localhost:3000 — check compose port mapping
```

### Local development

Requires **Node.js ≥ 22**, **npm ≥ 10**. Docker optional for code nodes.

```bash
git clone https://github.com/ppiiyo/AgentForge44.git
cd AgentForge44
cp .env.example .env
npm install
npm run db:push   # or db:migrate
npm run db:seed   # Simple Chatbot, Support Agent, Research Agent
npm run dev
```

Open the URL from the terminal. First registered user becomes admin.

---

## Pilot templates (seed)

1. **Simple Chatbot**
2. **Support Agent** — intent classify + reply draft
3. **Research Agent** — plan + Markdown brief

Specs: [docs/TEMPLATES_PHASE1.md](./docs/TEMPLATES_PHASE1.md)

---

## Docs map

| File | Content |
|------|---------|
| [docs/REVIVAL_PLAN.md](./docs/REVIVAL_PLAN.md) | 12-week plan |
| [docs/POSITIONING.md](./docs/POSITIONING.md) | ICP |
| [docs/PILOT_OFFER.md](./docs/PILOT_OFFER.md) | Pilot offer |
| [docs/deployment.md](./docs/deployment.md) | Production deploy |
| [docs/DEPENDENCY_UPGRADE_PLAN.md](./docs/DEPENDENCY_UPGRADE_PLAN.md) | Staged dependency upgrades |

---

## Contact

Pilot / license: **prodazzha44@gmail.com**  
Repo: https://github.com/ppiiyo/AgentForge44
