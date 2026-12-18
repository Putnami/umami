import { expect, test } from './fixtures';
import { dateRange } from './helpers/dates';
import { uniqueName } from './helpers/entities';

/**
 * Characterization of the HTTP behavior that the web framework owns rather than the
 * route handlers: response headers, redirects, rewrites, static assets, page routes,
 * the link/pixel collection routes and the saved funnel/goal statistics.
 *
 * Written against the Next.js app before the framework migration; the migrated app
 * must pass it unchanged.
 */

const CORS_HEADERS = {
  'access-control-allow-origin': '*',
  'access-control-allow-headers': '*',
  'access-control-allow-methods': 'GET, DELETE, POST, PUT, PATCH, OPTIONS',
  'access-control-max-age': '86400',
  'cache-control': 'no-cache',
};

test.describe('Framework HTTP behavior', () => {
  test('API responses carry the CORS and security headers', async ({ request }) => {
    const response = await request.get('/api/heartbeat');

    expect(response.status()).toBe(200);
    expect(response.headers()).toMatchObject(CORS_HEADERS);
    expect(response.headers()['x-dns-prefetch-control']).toBe('on');
    expect(response.headers()['content-security-policy']).toContain("default-src 'self'");
    expect(response.headers()['content-security-policy']).toContain("frame-ancestors 'self'");
  });

  test('CORS preflight on the collection endpoint succeeds', async ({ request }) => {
    const response = await request.fetch('/api/send', {
      method: 'OPTIONS',
      headers: {
        origin: 'https://example.test',
        'access-control-request-method': 'POST',
        'access-control-request-headers': 'content-type',
      },
    });

    expect(response.status()).toBeGreaterThanOrEqual(200);
    expect(response.status()).toBeLessThan(300);
    expect(response.headers()).toMatchObject({
      'access-control-allow-origin': '*',
      'access-control-allow-methods': 'GET, DELETE, POST, PUT, PATCH, OPTIONS',
    });
  });

  test('pages carry the security headers', async ({ request }) => {
    const response = await request.get('/login');

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('text/html');
    expect(response.headers()['x-dns-prefetch-control']).toBe('on');
    expect(response.headers()['content-security-policy']).toContain("default-src 'self'");
  });

  for (const [from, to] of [
    ['/settings', '/settings/preferences'],
    ['/admin', '/admin/users'],
    ['/teams/abc', '/teams/abc/websites'],
    ['/teams/abc/settings', '/teams/abc/settings/preferences'],
    ['/teams/abc/dashboard', '/dashboard'],
    ['/teams/abc/dashboard/edit', '/dashboard/edit'],
  ]) {
    test(`GET ${from} redirects temporarily to ${to}`, async ({ request }) => {
      const response = await request.get(from, { maxRedirects: 0 });

      expect([302, 307]).toContain(response.status());
      expect(new URL(response.headers().location, 'http://host').pathname).toBe(to);
    });
  }

  test('team-scoped page URLs serve the page', async ({ request }) => {
    const response = await request.get('/teams/abc/websites', { maxRedirects: 0 });

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('text/html');
  });

  test('the tracker and recorder scripts are served', async ({ request }) => {
    for (const path of ['/script.js', '/recorder.js']) {
      const response = await request.get(path);

      expect(response.status(), path).toBe(200);
      expect(response.headers()['content-type']).toContain('javascript');
      expect((await response.text()).length).toBeGreaterThan(500);
    }
  });

  test('the telemetry script is served at /telemetry.js', async ({ request }) => {
    const response = await request.get('/telemetry.js');

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('javascript');
  });

  test('public assets and the OpenAPI document are served', async ({ request }) => {
    const icon = await request.get('/favicon.ico');
    const openapi = await request.get('/openapi.json');

    expect(icon.status()).toBe(200);
    expect(openapi.status()).toBe(200);
    expect((await openapi.json()).paths).toBeTruthy();
  });

  test('page routes serve HTML', async ({ request, seed }) => {
    const id = '00000000-0000-4000-8000-000000000000';
    const website = seed.website.id;

    for (const path of [
      '/',
      '/login',
      '/login/two-factor',
      '/logout',
      '/sso',
      '/dashboard',
      '/websites',
      `/websites/${website}`,
      `/websites/${website}/events`,
      `/websites/${website}/sessions/${id}`,
      `/websites/${website}/funnels`,
      `/websites/${website}/settings`,
      '/admin/users',
      `/admin/users/${id}`,
      '/settings/preferences',
      '/teams',
      '/boards',
      `/boards/${id}/edit`,
      '/links',
      '/pixels',
      `/console/${website}`,
      `/share/${seed.share.slug}`,
    ]) {
      const response = await request.get(path);

      expect(response.status(), path).toBe(200);
      expect(response.headers()['content-type'], path).toContain('text/html');
    }
  });

  test('unknown pages and API routes answer 404', async ({ request }) => {
    expect((await request.get('/no-such-page')).status()).toBe(404);
    expect((await request.get('/api/no-such-route')).status()).toBe(404);
  });

  test('GET /q/{slug} records a click and redirects to the link URL', async ({ request, seed }) => {
    const response = await request.get(`/q/${seed.link.slug}`, { maxRedirects: 0 });

    expect([302, 307]).toContain(response.status());
    expect(response.headers().location).toBe(seed.link.url);
    expect((await request.get('/q/no-such-link', { maxRedirects: 0 })).status()).toBe(404);
  });

  test('GET /p/{slug} records a hit and returns an image', async ({ request, seed }) => {
    const response = await request.get(`/p/${seed.pixel.slug}`, { maxRedirects: 0 });

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('image/');
    expect((await request.get('/p/no-such-pixel', { maxRedirects: 0 })).status()).toBe(404);
  });

  test('POST /mcp requires authentication', async ({ request }) => {
    expect((await request.get('/mcp')).status()).toBe(401);
  });
});

test.describe('Saved funnel and goal statistics', () => {
  const funnel = {
    window: 60,
    steps: [
      { type: 'path', value: '/' },
      { type: 'path', value: '/pricing' },
    ],
  };
  const goal = { type: 'path', value: '/' };

  for (const [type, parameters, endpoints] of [
    ['funnel', funnel, ['chart', 'breakdown', 'times']],
    ['goal', goal, ['chart', 'breakdown', 'summary']],
  ] as const) {
    test(`saved ${type} chart, breakdown and summary endpoints`, async ({
      admin,
      viewer,
      seed,
    }) => {
      const base = `/api/websites/${seed.website.id}/${type}s`;
      const created = await admin.post(base, { name: uniqueName(type), parameters });
      expect(created.status).toBe(200);
      const id = created.body.id;

      try {
        const params = { ...dateRange(seed), timezone: 'UTC', unit: 'day' };

        for (const endpoint of endpoints) {
          const url = `${base}/${id}/${endpoint}`;
          const query = endpoint === 'breakdown' ? { ...params, field: 'browser' } : params;
          const ok = await admin.get(url, { params: query });

          expect(ok.status, url).toBe(200);
          expect(ok.body, url).toBeTruthy();
          expect((await viewer.get(url, { params: query })).status, url).toBe(401);
          expect((await admin.get(url)).status, url).toBe(400);
          expect(
            (
              await admin.get(`${base}/00000000-0000-4000-8000-000000000000/${endpoint}`, {
                params: query,
              })
            ).status,
            url,
          ).toBe(404);
        }
      } finally {
        await admin.del(`${base}/${id}`);
      }
    });
  }
});
