export interface LlmMessage {
  role: 'system' | 'user' | 'assistant' | 'tool';
  content: string;
}

export interface LlmGenerateOptions {
  model?: string;
  temperature?: number;
  maxTokens?: number;
}

export interface LlmResponse {
  content: string;
  usage: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
  provider: 'gemini' | 'ollama';
}

export interface ILlmProvider {
  readonly providerName: 'gemini' | 'ollama';
  generate(messages: LlmMessage[], options?: LlmGenerateOptions): Promise<LlmResponse>;
}
