# AgentForge44 — 12-Week Revival Plan

**Start:** 2026-12-13  
**Goal:** Reach 2–3 real pilots with a stable, commercially clear product.

## Positioning

Self-hosted visual multi-agent orchestrator with production-grade Docker sandboxing and one-click REST/WebSocket deployment.

Build autonomous agent networks on a canvas, run untrusted code in hardened Docker sandboxes, ship them as versioned APIs in minutes.

## Primary ICP (priority order)

1. **AI agencies / studios** building agents for clients (need control, security, white-label API)
2. **Internal AI teams** in mid-size companies (50–500 people)
3. Advanced solo builders blocked by limits of Flowise / Langflow / pure frameworks

## Phase 0 — Stabilization (Weeks 1–2)

**Exit criteria:** clean `main`, green CI, working public demo, single version truth.

- [ ] Staged dependency upgrades (do **not** merge Dependabot mega-PR #29 wholesale)
- [ ] Align `package.json` version with CHANGELOG (recommend `0.8.0` after stabilization; reserve `1.0.0` for pilot-ready)
- [ ] Fresh clone works: `docker compose up` and `npm run dev`
- [ ] Public demo URL verified or replaced (README links must work)
- [ ] Repo hygiene: labels, close junk issues, clear milestones

## Phase 1 — Product Hardening (Weeks 3–5)

**Exit criteria:** a stranger can reach first successful agent run in ≤10 minutes; pilot offer exists on paper.

- [ ] Onboarding wizard / first-run path ≤ 10 minutes
- [ ] Ready templates (≥4):
  - Support Agent (intake → classify → RAG → optional HITL → reply)
  - Research Agent (query → parallel search → synthesis)
  - Code Review Agent (diff/webhook → review → comment)
  - Hybrid RAG pipeline
  - Human-in-the-loop approval flow
- [ ] Written pricing + pilot offer (`docs/PILOT_OFFER.md`)
- [ ] Pilot runbook (success metrics, support channel, rollback)
- [ ] Minimal landing page with clear CTA (Request pilot / Book demo)

## Phase 2 — Go-to-Market (Weeks 6–9)

**Exit criteria:** ≥10 real conversations; pilot applications flowing.

- [ ] AI Lounge: updated profile, architecture post, mastermind question
- [ ] 30–50 outreach touches to AI agencies / studios
- [ ] Content cadence 1–2× per week (short build videos + technical posts)
- [ ] Waitlist / pilot application form

## Phase 3 — Pilots & Iteration (Weeks 10–12)

**Exit criteria:** 2–3 pilots running; Go/No-Go decision vs EIDOS focus.

- [ ] 2–3 pilots with written success criteria
- [ ] Weekly check-ins with pilot owners
- [ ] Only top 3–5 product fixes from feedback (no scope explosion)
- [ ] Decision: continue AgentForge44 as primary vs maintenance mode

## Explicit non-goals (now)

- No major new feature work unrelated to pilots
- No parallel hard commercial push of EIDOS + AgentForge44
- No open-sourcing the core product
- No enterprise sales motion before first real users

## Success metrics (12 weeks)

| Metric | Target |
|--------|--------|
| Working public demo | Yes |
| Ready templates | ≥ 4 |
| Pilot conversations | ≥ 10 |
| Running pilots | ≥ 2–3 |
| Paying customer or signed LOI | ≥ 1 |
| Critical bugs in pilot environments | 0 |

## Related docs

- `docs/POSITIONING.md`
- `docs/PILOT_OFFER.md`
- GitHub labels: `phase-0` … `phase-3`, `priority-critical`, `gtm`
