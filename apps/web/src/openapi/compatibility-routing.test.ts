import { describe, expect, test } from 'vitest';
import { nextRewrite } from '@/lib/next-config';

// The legacy report routes are served by the compat routes through the server's rewrite
// (the query is kept by the server, which rewrites the path alone).
describe('legacy report compatibility routing', () => {
  const request = new Request('https://example.com/');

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
    expect(nextRewrite(request, path)).toBe(`/compat${path}`);
  });

  test('leaves feature routes unchanged', () => {
    expect(nextRewrite(request, '/api/websites/website-id/funnels')).toBeUndefined();
    expect(nextRewrite(request, '/api/reportsx')).toBeUndefined();
  });
});
