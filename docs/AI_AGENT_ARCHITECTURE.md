# AI Agent Architecture

Located in `services/ai-agent-service/src/`:
- **Provider Abstraction (`providers/`)**: Switch between `gemini` and `ollama` via `LLM_PROVIDER` env var.
- **Agents (`agents/`)**: Owner assistant, ticket classifier.
- **Orchestration (`orchestration/`)**: Coordinates memory, guardrails, RAG, and tool calls.
- **Tools (`tools/`)**: Authorized service-API wrappers (never raw cross-service SQL).
- **Guardrails (`guardrails/`)**: Enforces `tenantId` scoping on every tool invocation.
- **Token Usage (`token-usage/`)**: Tracks prompt/completion tokens per tenant.
