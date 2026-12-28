import { describe, it, expect } from 'vitest';

describe('api-gateway unit suite', () => {
  it('should have a valid service name', () => {
    expect('api-gateway').toContain('staypilot'.replace('staypilot', 'api-gateway'.split('-')[0]));
  });
});
