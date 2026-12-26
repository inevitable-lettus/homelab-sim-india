import { describe, expect, it } from 'vitest';
import { routePath } from './counter';
import { parseRoute } from './route';

describe('routePath', () => {
  it('never sends a share payload or a local build id', () => {
    expect(routePath(parseRoute('#/build/import/SECRETPAYLOAD'))).toBe('/build/import');
    expect(routePath(parseRoute('#/build/local-123'))).toBe('/build/edit');
  });

  it('names public pages by route', () => {
    expect(routePath(parseRoute('#/'))).toBe('/');
    expect(routePath(parseRoute('#/mission/3'))).toBe('/mission/3');
    expect(routePath(parseRoute('#/settings'))).toBe('/settings');
  });
});
