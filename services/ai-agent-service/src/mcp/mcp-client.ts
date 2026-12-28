export interface McpToolDefinition {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
}

export class McpClient {
  async listTools(): Promise<McpToolDefinition[]> {
    return [];
  }
}
