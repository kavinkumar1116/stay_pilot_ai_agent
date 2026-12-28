import { ILlmProvider } from '../providers/llm-provider.interface.js';
import { TenantContext } from '@staypilot/shared-types';

export class OwnerAssistantAgent {
  constructor(private readonly llm: ILlmProvider) {}

  async run(query: string, context: TenantContext): Promise<string> {
    const response = await this.llm.generate([
      {
        role: 'system',
        content: `You are StayPilot AI Assistant for tenant ${context.tenantId}. Only use authorized tools.`,
      },
      { role: 'user', content: query },
    ]);
    return response.content;
  }
}
