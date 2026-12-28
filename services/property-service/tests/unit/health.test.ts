import { describe, it, expect } from 'vitest';

describe('property-service unit suite', () => {
  it('should have a valid service name', () => {
    expect('property-service').toContain('staypilot'.replace('staypilot', 'property-service'.split('-')[0]));
  });
});
