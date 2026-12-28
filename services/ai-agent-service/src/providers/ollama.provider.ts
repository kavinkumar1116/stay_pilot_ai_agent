import { ILlmProvider, LlmGenerateOptions, LlmMessage, LlmResponse } from './llm-provider.interface.js';

export class OllamaProvider implements ILlmProvider {
  public readonly providerName = 'ollama' as const;

  constructor(
    private readonly baseUrl = 'http://localhost:11434',
    private readonly defaultModel = 'llama3.1',
  ) {}

  async generate(messages: LlmMessage[], options?: LlmGenerateOptions): Promise<LlmResponse> {
    const lastMessage = messages[messages.length - 1]?.content ?? '';
    return {
      content: `[Ollama:${options?.model ?? this.defaultModel}@${this.baseUrl}] Placeholder response for: ${lastMessage}`,
      usage: { promptTokens: 0, completionTokens: 0, totalTokens: 0 },
      provider: 'ollama',
    };
  }
}
