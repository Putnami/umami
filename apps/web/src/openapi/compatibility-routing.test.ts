import { describe, expect, test } from 'vitest';
import { nextConfigRewrite } from '@/lib/next-config';

// The rewrites of next.config, tested through the Putnami HTTP rewrite that
// replaced them (the query string is kept by the server, not the rewrite).
const rewrite = (path: string) =>
  nextConfigRewrite(new Request(`https://example.com${path}`), path);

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
