export interface ConversationTurn {
  role: 'user' | 'assistant';
  content: string;
  createdAt: Date;
}

export class ConversationMemory {
  async getHistory(_tenantId: string, _conversationId: string): Promise<ConversationTurn[]> {
    return [];
  }
}
