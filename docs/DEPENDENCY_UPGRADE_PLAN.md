# Staged Dependency Upgrade Plan (PR #29)

**Do not merge the mega Dependabot PR in one shot.**

Open PR #29 updates ~70 packages, including multiple major bumps. Use batches.

## Batch A — Security & HTTP edge (lowest product risk first)

Target packages (adjust to exact PR list):
- axios
- helmet
- express-rate-limit / rate-limit-redis
- compression
- cors (if present)
- Sentry packages (major may need config review)

**Verify:** `npm test`, health endpoints, auth login/logout.

## Batch B — LLM provider SDKs

- `@anthropic-ai/sdk`
- `openai`
- `@google/genai`
- `ollama`

**Verify:** one call path per provider in sandbox/dev; fallback/circuit-breaker paths still compile and run.

## Batch C — Data / queues

- `drizzle-orm` / `drizzle-kit`
- `better-sqlite3`
- `postgres`
- `ioredis`
- `bullmq`

**Verify:** migrate/push, enqueue job, basic worker path, redis-backed rate limit if enabled.

## Batch D — Frontend toolchain (non-major first)

- react / react-dom (prefer minor/patch within 19.x unless forced)
- vite / plugin-react
- tailwind packages
- playwright
- vitest / coverage (major Vitest = separate attention)

**Verify:** `npm run build`, critical Playwright path, canvas loads.

## Batch E — High-risk majors (own PR each if possible)

| Package | From → To (approx) | Risk |
|---------|--------------------|------|
| express | 4 → 5 | High (middleware / types) |
| zod | 3 → 4 | High (schema API) |
| typescript | 5 → 7 | High (typecheck surface) |
| isolated-vm | 5 → 7 | **Critical** for sandbox |
| ioredis | 5 → 6 | Medium-high |

**Verify for isolated-vm:** code-node execution, timeout kill, memory limit behavior, no privilege escalation assumptions broken.

## Process per batch

1. Branch from latest `main`
2. Apply only that batch
3. `npm install`
4. `npm run lint` && `npm test`
5. Manual smoke: login → create tiny graph → execute → hit API
6. PR with notes of skipped packages and why

## Definition of done for Phase 0 dependency work

- [ ] No unbounded mega-PR left as the only path
- [ ] Critical runtime path green on current `main`
- [ ] Known deferred majors documented with owners/dates
