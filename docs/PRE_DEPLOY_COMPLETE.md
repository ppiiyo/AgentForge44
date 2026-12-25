# Pre-deploy completion checklist

Everything below is done **in-repo** without a live host. Deploy is the only gate left for a public URL.

## Product / GTM package

- [x] `docs/REVIVAL_PLAN.md` — 12 weeks
- [x] `docs/POSITIONING.md` — ICP
- [x] `docs/PILOT_OFFER.md` — 30-day pilot terms
- [x] `docs/AI_LOUNGE_POST.md` — post draft
- [x] `docs/LANDING_COPY.md` — landing text
- [x] `docs/TEMPLATES_PHASE1.md` — acceptance specs
- [x] `docs/DEPENDENCY_UPGRADE_PLAN.md` — staged deps
- [x] `docs/WEEK1_OWNER_CHECKLIST.md` — local smoke
- [x] `docs/DEMO_DEPLOY.md` — VPS runbook
- [x] `docs/NODE_TYPES.md` — StrategyFactory catalog

## README honesty

- [x] EN / RU / ZH: proprietary license (not MIT)
- [x] Dead `kostromai44.app` marketing links removed / status corrected
- [x] Pilot CTA + docs map

## Seed marketplace (Phase 1 templates)

| id | Purpose |
|----|---------|
| `simple-chatbot` | Baseline |
| `support-agent` | Agency demo |
| `research-agent` | Research brief |
| `code-review-agent` | Diff + `reviewer` gate |
| `rag-qa` | `rag` retrieve + answer |
| `hitl-approval` | `human_confirmation` pause |

Seed is **idempotent by template id** (`scripts/seed-db.ts`).

## Ops files

- [x] `.env.example` documented
- [x] `docker-compose.yml` full stack (frontend, backend, executor, redis, postgres)
- [x] CI workflows already present (ci, codeql, deploy build, load-test, preview, release, security)

## Owner-only remaining

1. Local smoke (`WEEK1_OWNER_CHECKLIST.md`)
2. VPS + `docs/DEMO_DEPLOY.md` → public URL
3. Dependabot batches (`DEPENDENCY_UPGRADE_PLAN.md`)
4. `package.json` version `0.8.0` + tag after green smoke
5. Paste live URL into README demo line
6. Publish AI Lounge post

## Explicit non-goals until after first pilot

- Multi-tenant SaaS billing
- Full SSO productization
- Merging Dependabot mega-PR #29 in one shot
