import { TenantContext } from '@staypilot/shared-types';

export interface RetrievedChunk {
  documentId: string;
  content: string;
  score: number;
}

export class RagPipeline {
  async retrieve(_query: string, _context: TenantContext, _topK = 5): Promise<RetrievedChunk[]> {
    return [];
  }
}
