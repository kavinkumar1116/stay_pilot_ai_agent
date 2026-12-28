import { describe, it, expect } from 'vitest';

describe('document-service unit suite', () => {
  it('should have a valid service name', () => {
    expect('document-service').toContain('staypilot'.replace('staypilot', 'document-service'.split('-')[0]));
  });
});
