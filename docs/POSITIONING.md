# Positioning — AgentForge44

## One-liner

Visual multi-agent orchestrator you can self-host: build agent networks on a canvas, run code in hardened Docker sandboxes, ship them as REST/WebSocket APIs in minutes.

## Problem

Teams prototype agents in notebooks, scripts, or lightweight no-code tools — then hit a wall in production:

- Weak or missing isolation for tool/code execution
- Weeks of custom backend for queues, retries, auth, and APIs
- Vendor lock-in on hosted agent platforms
- No serious multiplayer editing or debuggability

## Solution

AgentForge44 combines:

1. **Visual DAG canvas** (React Flow) for multi-agent graphs
2. **Topological parallel scheduler** (Kahn) with deterministic execution order
3. **Hardened Docker sandboxes** (`cap-drop ALL`, read-only FS, memory/time limits)
4. **One-click deploy** of a graph as versioned REST + WebSocket API
5. **Resilience**: retries, circuit breakers, provider fallback (OpenAI / Claude / Gemini / Ollama)
6. **Real-time collaboration** + time-travel style state snapshots
7. **Self-hosted** under a commercial proprietary license

## Competitive contrast

| Capability | Flowise / Langflow | CrewAI / LangGraph | Hosted SaaS (e.g. Relevance) | AgentForge44 |
|------------|--------------------|--------------------|------------------------------|--------------|
| Visual canvas | Yes | No / limited | Yes | Yes |
| Hardened Docker sandbox | Rare | No | Sometimes | Yes |
| One-click production API | Limited | Manual | Yes | Yes |
| Real-time multiplayer | Rare | No | Rare | Yes |
| Full self-host control | Yes | Yes | No | Yes |
| Commercial license path | OSS | OSS | SaaS only | Proprietary |

## ICP messaging

### AI agencies / studios
“Ship client agent systems as APIs without giving up security or control.”

### Internal AI teams
“Self-host multi-agent workflows with auditability, isolation, and production ops primitives.”

### Advanced builders
“Graduate from prototype graphs to something you can actually run and sell.”

## Not for (now)

- Absolute beginners who only need Zapier-style linear automations
- Teams that require fully managed SaaS with zero ops
- Enterprise procurement cycles before product-market proof

## Proof points to emphasize in sales/demo

- Sandbox security flags and limits
- Graph → API in one action
- Provider failover demo
- Collaboration cursors (if demo environment supports multi-user)
- Latency / cost telemetry on a sample pipeline
