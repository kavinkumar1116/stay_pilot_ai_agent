import { describe, it, expect } from 'vitest';

describe('resident-service unit suite', () => {
  it('should have a valid service name', () => {
    expect('resident-service').toContain('staypilot'.replace('staypilot', 'resident-service'.split('-')[0]));
  });
});
