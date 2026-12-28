import { TenantContext } from '@staypilot/shared-types';

export interface IAgentTool<TInput = unknown, TOutput = unknown> {
  readonly name: string;
  readonly description: string;
  execute(input: TInput, context: TenantContext): Promise<TOutput>;
}
