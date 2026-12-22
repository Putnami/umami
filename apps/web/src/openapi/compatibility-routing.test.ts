import { describe, expect, test } from 'vitest';
import { rewrites } from '@/lib/http-config';

// The legacy report rewrites of next.config, now the request rewrite of the Putnami app
// (the query is kept by the router, which rewrites the path alone).
const rewrite = (path: string) => rewrites(new Request(`https://example.com${path}`), path);

describe('legacy report compatibility routing', () => {
  test.each([
    '/api/reports',
    '/api/reports/saved-report-id',
    ...[
      'attribution',
      'breakdown',
      'funnel',
      'goal',
      'heatmap',
      'journey',
      'performance',
      'retention',
      'revenue',
      'utm',
    ].map(type => `/api/reports/${type}`),
    '/api/websites/website-id/reports',
  ])('rewrites %s', path => {
    expect(rewrite(path)).toBe(`/compat${path}`);
  });

  test('leaves feature routes unchanged', () => {
    expect(rewrite('/api/websites/website-id/funnels')).toBeUndefined();
  });
});
