export interface TokenUsageRecord {
  tenantId: string;
  userId: string;
  provider: 'gemini' | 'ollama';
  model: string;
  promptTokens: number;
  completionTokens: number;
  totalTokens: number;
}

export class TokenUsageTracker {
  async record(_usage: TokenUsageRecord): Promise<void> {
    // Persist token usage metrics per tenant
  }
}
