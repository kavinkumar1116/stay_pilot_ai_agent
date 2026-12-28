import { ILlmProvider, LlmGenerateOptions, LlmMessage, LlmResponse } from './llm-provider.interface.js';

export class GeminiProvider implements ILlmProvider {
  public readonly providerName = 'gemini' as const;

  constructor(
    private readonly apiKey: string,
    private readonly defaultModel = 'gemini-2.0-flash',
  ) {}

  async generate(messages: LlmMessage[], options?: LlmGenerateOptions): Promise<LlmResponse> {
    if (!this.apiKey) {
      throw new Error('GEMINI_API_KEY is not configured');
    }
    const lastMessage = messages[messages.length - 1]?.content ?? '';
    return {
      content: `[Gemini:${options?.model ?? this.defaultModel}] Placeholder response for: ${lastMessage}`,
      usage: { promptTokens: 0, completionTokens: 0, totalTokens: 0 },
      provider: 'gemini',
    };
  }
}
