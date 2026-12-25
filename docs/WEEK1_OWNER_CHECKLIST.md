# Week 1 — Owner checklist (you run this locally)

GitHub docs are in place. These steps need your machine / cloud account.

## Day 1–2 — Smoke from clean clone

```bash
git clone https://github.com/ppiiyo/AgentForge44.git
cd AgentForge44
cp .env.example .env
```

1. Set `JWT_SECRET` and `ENCRYPTION_MASTER_KEY` (≥32 chars, different values).
2. `npm install`
3. `npm run db:push` (or `db:migrate`) then `npm run db:seed`
4. `npm run dev` → open UI → register first user (admin)
5. Create a minimal graph → execute → call exported API if available
6. Separately: `docker compose up --build` and hit health endpoint

**Record failures** in a new issue labeled `phase-0` (paste logs, OS, Node version).

## Day 2–4 — Dependencies (PR #29)

Follow `docs/DEPENDENCY_UPGRADE_PLAN.md`:

1. **Do not** merge the full Dependabot PR.
2. Branch `deps/batch-a-security` → only Batch A packages → CI + smoke.
3. Then Batch B (LLM SDKs), C (data/queues), D (frontend toolchain).
4. Batch E majors (express 5, zod 4, isolated-vm 7, typescript 7) only with extra sandbox tests.

## Day 3–5 — Demo URL

Pick one:

- **A.** Deploy read-only demo (Docker on a VPS / Fly / Railway) with sample templates, no customer data  
- **B.** Remove all legacy `kostromai44.app` links from `README.ru.md` / `README.zh.md` until A is live  

English `README.md` already states demo is being restored.

## Day 5 — Version truth

After smoke is green:

```bash
# in package.json set "version": "0.8.0"
git tag v0.8.0
git push origin v0.8.0
```

Update `CHANGELOG.md` `[0.8.0]` from Unreleased → dated release notes (smoke + docs only is fine).

## Day 5–7 — Hygiene

- [ ] Close issue `#13` (“Wow”)
- [ ] Confirm labels exist: phase-0…3, priority-critical, gtm
- [ ] Optional: create GitHub milestone “Phase 0 — Stabilization”

## Done when

- [ ] Clean clone path documented and verified by you
- [ ] At least Batch A deps merged or explicitly deferred with note
- [ ] Demo live **or** all dead marketing links removed
- [ ] `package.json` version is `0.8.0` and tagged

Then start Phase 1 templates: `docs/TEMPLATES_PHASE1.md` (Support + Research first).
