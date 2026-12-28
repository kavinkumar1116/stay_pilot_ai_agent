import { TenantContext } from '@staypilot/shared-types';
import { createLlmProvider } from '../providers/provider.factory.js';
import { OwnerAssistantAgent } from '../agents/owner-assistant.agent.js';

export class AgentOrchestrator {
  private readonly ownerAgent = new OwnerAssistantAgent(createLlmProvider());

  async handleUserQuery(query: string, context: TenantContext): Promise<string> {
    return this.ownerAgent.run(query, context);
  }
}
