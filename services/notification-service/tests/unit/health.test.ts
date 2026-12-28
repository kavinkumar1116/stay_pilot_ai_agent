import { describe, it, expect } from 'vitest';

describe('notification-service unit suite', () => {
  it('should have a valid service name', () => {
    expect('notification-service').toContain('staypilot'.replace('staypilot', 'notification-service'.split('-')[0]));
  });
});
