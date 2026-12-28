# RAG Architecture

1. Documents are uploaded to `document-service` (`:4008`).
2. Text is extracted and split by `chunker.ts`.
3. Embeddings are generated via the configured `EMBEDDING_PROVIDER` (`gemini` or `ollama`).
4. Vectors are stored in PostgreSQL `pgvector` scoped by `tenantId`.
5. `ai-agent-service` retrieves top-K tenant-filtered chunks via `RagPipeline`.
