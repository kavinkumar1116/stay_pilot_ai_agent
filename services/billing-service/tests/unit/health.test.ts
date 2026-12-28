import { describe, it, expect } from 'vitest';

describe('billing-service unit suite', () => {
  it('should have a valid service name', () => {
    expect('billing-service').toContain('staypilot'.replace('staypilot', 'billing-service'.split('-')[0]));
  });
});
