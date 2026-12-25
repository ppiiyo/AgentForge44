# Phase 0 — Execution Status (updated 2026-12-26)

## Done in-repo

### Labels
`phase-0` … `phase-3`, `priority-critical`, `gtm`

### Docs on `main`
| File | Purpose |
|------|---------|
| `docs/REVIVAL_PLAN.md` | 12-week plan |
| `docs/POSITIONING.md` | ICP + messaging |
| `docs/PILOT_OFFER.md` | 30-day pilot offer |
| `docs/TEMPLATES_PHASE1.md` | Template acceptance specs |
| `docs/DEPENDENCY_UPGRADE_PLAN.md` | Staged Dependabot plan |
| `docs/AI_LOUNGE_POST.md` | GTM post draft |
| `docs/LANDING_COPY.md` | Landing copy |
| `docs/WEEK1_OWNER_CHECKLIST.md` | Owner local checklist |
| `docs/PHASE0_STATUS.md` | This file |
| `CHANGELOG.md` | `[0.8.0] Unreleased` section |

### Product / hygiene commits
- **README.md** — pilot CTA, honest demo status, docs map
- **README.ru.md** / **README.zh.md** — dead demo links removed; false MIT/open-source claims corrected → Proprietary
- **`.env.example`** — clearer required secrets + comments
- **`scripts/seed-db.ts`** — added **Support Agent** + **Research Agent** templates; idempotent insert by id (no longer skips all if DB non-empty)

### Findings still true
- Public host `kostromai44.app` is not a reliable product demo — local Quick Start only until you deploy one.
- `package.json` version field may still say `1.0.0`; policy is **0.8.x** until pilot-ready tag (change after your smoke passes).
- Dependabot PR #29 must stay **batched** (`docs/DEPENDENCY_UPGRADE_PLAN.md`).

## Blocked without your machine / cloud

| Item | Why |
|------|-----|
| `npm install` / `docker compose` smoke | Needs your runtime |
| Merge Dependabot batches | Needs CI green on your branches |
| Live public demo URL | Needs hosting account + deploy |
| `git tag v0.8.0` | After smoke |
| Close issue `#13` via UI | GitHub issue write may require form confirm |

## Recommended next 48 hours (owner)

1. Follow `docs/WEEK1_OWNER_CHECKLIST.md` smoke path.
2. `npm run db:seed` on existing DB to pick up new templates (script now inserts missing ids).
3. Deploy any cheap demo **or** keep READMEs as-is (already honest).
4. Set `package.json` version to `0.8.0` and tag when green.
5. Post `docs/AI_LOUNGE_POST.md` when demo or local recording exists.

## Phase 1 code progress

- Seed marketplace: 3 templates (chatbot + support + research).
- Remaining templates from `TEMPLATES_PHASE1.md`: Code Review, Hybrid RAG, HITL — implement after smoke confirms node type catalog in executor matches seed node `type` strings.
