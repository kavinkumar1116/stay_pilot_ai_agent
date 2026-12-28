import { ILlmProvider } from './llm-provider.interface.js';
import { GeminiProvider } from './gemini.provider.js';
import { OllamaProvider } from './ollama.provider.js';

export function createLlmProvider(): ILlmProvider {
  const provider = (process.env.LLM_PROVIDER || 'gemini').toLowerCase();
  if (provider === 'ollama') {
    return new OllamaProvider(process.env.OLLAMA_BASE_URL, process.env.OLLAMA_MODEL);
  }
  return new GeminiProvider(process.env.GEMINI_API_KEY || '', process.env.GEMINI_MODEL);
}
