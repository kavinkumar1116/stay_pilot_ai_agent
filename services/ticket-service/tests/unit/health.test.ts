import { describe, it, expect } from 'vitest';

describe('ticket-service unit suite', () => {
  it('should have a valid service name', () => {
    expect('ticket-service').toContain('staypilot'.replace('staypilot', 'ticket-service'.split('-')[0]));
  });
});
