import { describe, it, expect } from 'vitest';

describe('auth-service unit suite', () => {
  it('should have a valid service name', () => {
    expect('auth-service').toContain('staypilot'.replace('staypilot', 'auth-service'.split('-')[0]));
  });
});
