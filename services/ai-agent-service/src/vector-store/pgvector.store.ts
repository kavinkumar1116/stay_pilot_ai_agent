export interface VectorRecord {
  id: string;
  tenantId: string;
  documentId: string;
  embedding: number[];
  content: string;
}

export class PgVectorStore {
  async similaritySearch(_tenantId: string, _queryEmbedding: number[], _limit = 5): Promise<VectorRecord[]> {
    return [];
  }
}
