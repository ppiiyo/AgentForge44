# Phase 1 — Starter Templates (Pilot-ready)

Ship **at least four** templates. Each must run from the UI and be exportable/callable via API.

## 1. Support Agent

**Flow:** Intake message → intent classification → knowledge retrieve (RAG or static KB) → optional human approval → reply draft/send.

**Acceptance**
- [ ] Happy path completes without manual node wiring beyond template load
- [ ] HITL node can pause and resume
- [ ] API run returns structured `{ intent, answer, citations? }`
- [ ] Failure path returns safe fallback text (no stack traces to client)

## 2. Research Agent

**Flow:** User query → planner → parallel search/fetch nodes → synthesizer → Markdown report artifact.

**Acceptance**
- [ ] Parallel branches actually run concurrently where independent
- [ ] Final node produces Markdown with sources section
- [ ] Timeout on one branch does not kill entire graph if designed with fallback

## 3. Code Review Agent

**Flow:** Input diff / PR payload → static checks node → LLM review node → summary + line comments JSON.

**Acceptance**
- [ ] Untrusted diff content stays inside sandbox boundaries for any code-exec nodes
- [ ] Output schema stable for API consumers
- [ ] Works with a fixture diff without external GitHub token (token optional enhancement)

## 4. Hybrid RAG Pipeline

**Flow:** Document ingest → chunk → embed/store → query → retrieve → answer with citations.

**Acceptance**
- [ ] Works with local/default vector path documented in template notes
- [ ] Empty corpus returns explicit empty-result behavior
- [ ] Basic ingest + query demo under 10 minutes on sample files

## 5. Human-in-the-loop Approval (optional 5th)

**Flow:** Agent proposal → approval gate → continue or reject branch.

**Acceptance**
- [ ] Clear UI state for pending approval
- [ ] Audit log entry for approve/reject
- [ ] API can resume run with decision payload

## Packaging rules

- Each template has a short README blurb (problem, inputs, outputs)
- Seeded via `npm run db:seed` or equivalent marketplace seed
- Named consistently in UI and docs
- No hard-coded production secrets; use env placeholders

## Tracking

Track implementation as separate issues labeled `phase-1`.
