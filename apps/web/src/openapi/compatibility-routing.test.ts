import { describe, expect, test } from 'vitest';
import { nextRewrites } from '@/lib/next-config';

// The rewrites of next.config.ts, ported to http().rewrite() in src/lib/next-config.ts. The query
// is kept by the server, which replaces the path alone.
function rewrite(path: string) {
  const request = new Request(`https://example.com${path}`);

  for (const rule of nextRewrites()) {
    const rewritten = rule(request, path);

    if (rewritten) {
      return rewritten;
    }
  }

  return undefined;
}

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
    expect(rewrite('/api/reportsx')).toBeUndefined();
  });
});
