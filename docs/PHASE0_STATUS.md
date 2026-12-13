# Phase 0 — Execution Status (2026-12-13)

## Done in-repo (this session)

### Labels
- `phase-0`, `phase-1`, `phase-2`, `phase-3`
- `priority-critical`, `gtm`

### Documents committed to `main`
| File | Purpose |
|------|---------|
| `docs/REVIVAL_PLAN.md` | Full 12-week plan |
| `docs/POSITIONING.md` | ICP + messaging |
| `docs/PILOT_OFFER.md` | 30-day pilot commercial template |
| `docs/TEMPLATES_PHASE1.md` | 5 template specs + acceptance |
| `docs/DEPENDENCY_UPGRADE_PLAN.md` | Staged approach for PR #29 |
| `docs/AI_LOUNGE_POST.md` | Post + mastermind + outreach draft |
| `docs/PHASE0_STATUS.md` | This status file |
| `CHANGELOG.md` | Added `[0.8.0] Unreleased` revival section |

### Findings
- Historical demo host `kostromai44.app` does **not** resolve as a live product site in public search (likely down or never production-DNS). **Must replace or redeploy before outreach.**
- `package.json` still reports `1.0.0` while CHANGELOG policy is now **0.8.x until pilot-ready**. Owner should set `"version": "0.8.0"` in the same PR as first stabilization tag.
- Dependabot PR #29 remains high-risk; follow staged batches only.

## Remaining Phase 0 (owner machine / infra)

These cannot be completed solely from GitHub file writes:

1. **Local smoke**
   - Fresh clone → `cp .env.example .env` → generate secrets → `docker compose up --build`
   - `npm install && npm run db:push && npm run db:seed && npm run dev`
   - Login → create graph → execute → call API

2. **Dependencies**
   - Open PR #29; apply Batch A only first; CI + smoke; repeat batches

3. **Demo**
   - Deploy public read-only demo (Vercel/Fly/VPS) OR remove broken links from all README locales
   - Put working URL in README Quick Start + CTA

4. **Issues hygiene**
   - Close junk `#13` if still open
   - Create tracking issues for each P0 checkbox (GitHub UI may require form confirm for issue API)

5. **Version tag**
   - After smoke green: set package version `0.8.0`, tag `v0.8.0`, short release note pointing at revival docs

## Phase 1 kickoff (immediately after Phase 0 exit)

1. Implement templates per `docs/TEMPLATES_PHASE1.md` (Support + Research first)
2. Tighten first-run onboarding to ≤10 minutes
3. Publish pilot offer (price TBD) and start AI Lounge post from `docs/AI_LOUNGE_POST.md`

## Decision log

- **Primary product for next 8–12 weeks:** AgentForge44
- **EIDOS:** maintenance / opportunistic pilots only
- **License:** remain proprietary; pilots under `docs/PILOT_OFFER.md`
