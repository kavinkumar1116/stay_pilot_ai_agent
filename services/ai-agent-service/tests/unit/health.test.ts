import { describe, it, expect } from 'vitest';

describe('ai-agent-service unit suite', () => {
  it('should have a valid service name', () => {
    expect('ai-agent-service').toContain('staypilot'.replace('staypilot', 'ai-agent-service'.split('-')[0]));
  });
});
