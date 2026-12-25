# Node types (executor)

Source of truth: `src/api/strategies/index.ts` → `StrategyFactory`.

Use these exact `type` strings in marketplace seed graphs and blueprints.

| type | Strategy | Notes |
|------|----------|--------|
| `input` | InputNodeStrategy | Entry variables |
| `prompt` | PromptNodeStrategy | Template string with `{var}` |
| `gemini` | GeminiNodeStrategy | LLM call (provider matrix may still use this node id) |
| `reviewer` | ReviewerNodeStrategy | Criteria + threshold feedback loop |
| `tool` | ToolNodeStrategy | Tool / sandbox-related |
| `webhook` | WebhookNodeStrategy | Outbound webhook |
| `multimodal` | MultimodalNodeStrategy | Multimodal inputs |
| `router` | RouterNodeStrategy | Branching |
| `output` | OutputNodeStrategy | Terminal |
| `rag` | RAGNodeStrategy | Vector search via `ragService` |
| `vector-search` | RAGNodeStrategy | Alias of `rag` |
| `human_confirmation` | HumanConfirmationNodeStrategy | Throws `PAUSED_FOR_CONFIRMATION:{nodeId}` until resume |
| `prompt_optimizer` | PromptOptimizerNodeStrategy | Prompt refinement |
| `debate` | DebateNodeStrategy | Multi-perspective debate |

## Pilot templates and types used

| Template id | Node types |
|-------------|------------|
| `simple-chatbot` | input → prompt → gemini → output |
| `support-agent` | input → prompt/gemini (parallel paths) → output |
| `research-agent` | input → prompt/gemini → output |
| `code-review-agent` | input → prompt → gemini → reviewer → output |
| `rag-qa` | input → rag → prompt → gemini → output |
| `hitl-approval` | input → prompt → gemini → human_confirmation → output |

Unknown types throw: `Unknown or unimplemented node type strategy: …`.
