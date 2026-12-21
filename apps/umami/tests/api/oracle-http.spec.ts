import { expect, test } from './fixtures';

/**
 * Characterization of the HTTP surface that the framework provides around the route handlers:
 * redirects, rewrites, response headers, static assets, the tracker scripts, page routes and the
 * collection shortcuts (/p, /q). These are framework behaviors (next.config.ts, the App Router),
 * so they pin what a change of framework must keep.
 */

function location(response: { headers: Record<string, string> }) {
  const value = response.headers.location ?? '';
  return value ? new URL(value, 'http://placeholder').pathname : '';
}

test.describe('Framework HTTP surface', () => {
  test('configured redirects are temporary and keep the team id', async ({ request }) => {
    const cases: [string, string][] = [
      ['/settings', '/settings/preferences'],
      ['/admin', '/admin/users'],
      ['/teams/abc', '/teams/abc/websites'],
      ['/teams/abc/settings', '/teams/abc/settings/preferences'],
      ['/teams/abc/dashboard', '/dashboard'],
      ['/teams/abc/dashboard/edit', '/dashboard/edit'],
    ];

    for (const [from, to] of cases) {
      const response = await request.get(from, { maxRedirects: 0 });

      expect(response.status(), from).toBe(307);
      expect(location({ headers: response.headers() }), from).toBe(to);
    }
  });

  test('API responses carry the CORS and cache headers', async ({ request }) => {
    const response = await request.get('/api/heartbeat');
    const headers = response.headers();

    expect(response.status()).toBe(200);
    expect(await response.json()).toEqual({ ok: true });
    expect(headers['access-control-allow-origin']).toBe('*');
    expect(headers['access-control-allow-headers']).toBe('*');
    expect(headers['access-control-allow-methods']).toBe('GET, DELETE, POST, PUT, PATCH, OPTIONS');
    expect(headers['access-control-max-age']).toBe('86400');
    expect(headers['cache-control']).toBe('no-cache');
  });

  test('a CORS preflight on the collection endpoint succeeds', async ({ request }) => {
    const response = await request.fetch('/api/send', {
      method: 'OPTIONS',
      headers: {
        Origin: 'https://example.com',
        'Access-Control-Request-Method': 'POST',
        'Access-Control-Request-Headers': 'content-type',
      },
    });
    const headers = response.headers();

    expect(response.status()).toBeLessThan(300);
    expect(headers['access-control-allow-origin']).toBe('*');
    expect(headers['access-control-allow-methods']).toContain('POST');
  });

  test('pages carry the security headers', async ({ request }) => {
    const response = await request.get('/login');
    const headers = response.headers();

    expect(response.status()).toBe(200);
    expect(headers['x-dns-prefetch-control']).toBe('on');
    expect(headers['content-security-policy']).toContain("default-src 'self'");
    expect(headers['content-security-policy']).toContain("frame-ancestors 'self'");
  });

  test('the tracker and recorder scripts are served with cross-origin cache headers', async ({
    request,
  }) => {
    for (const path of ['/script.js', '/recorder.js']) {
      const response = await request.get(path);
      const headers = response.headers();

      expect(response.status(), path).toBe(200);
      expect(headers['content-type'], path).toMatch(/javascript/);
      expect(headers['access-control-allow-origin'], path).toBe('*');
      expect(headers['cache-control'], path).toBe('public, max-age=86400, must-revalidate');
      expect((await response.text()).length, path).toBeGreaterThan(500);
    }
  });

  test('the telemetry script is rewritten to its API route', async ({ request }) => {
    const response = await request.get('/telemetry.js');

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toMatch(/javascript/);
  });

  test('static files and the OpenAPI document are served', async ({ request }) => {
    const icon = await request.get('/favicon.ico');
    const openapi = await request.get('/openapi.json');

    expect(icon.status()).toBe(200);
    expect(icon.headers()['content-type']).toMatch(/icon/);
    expect(openapi.status()).toBe(200);
    expect((await openapi.json()).paths).toBeTruthy();
  });

  test('page routes render HTML', async ({ request, seed }) => {
    const paths = [
      '/',
      '/login',
      '/login/two-factor',
      '/logout',
      '/sso',
      '/dashboard',
      '/websites',
      `/websites/${seed.website.id}`,
      `/websites/${seed.website.id}/events`,
      `/websites/${seed.website.id}/sessions`,
      `/websites/${seed.website.id}/realtime`,
      `/websites/${seed.website.id}/settings`,
      '/settings/preferences',
      '/settings/profile',
      '/admin/users',
      `/teams/${seed.team.id}/websites`,
      `/share/${seed.share.slug}`,
      `/share/${seed.share.slug}/events`,
    ];

    for (const path of paths) {
      const response = await request.get(path, { maxRedirects: 0 });

      expect(response.status(), path).toBe(200);
      expect(response.headers()['content-type'], path).toMatch(/text\/html/);

      const html = await response.text();

      expect(html, path).toContain('<html');
      expect(html, path).toContain('/favicon.ico');
    }
  });

  test('unknown pages and API routes answer 404', async ({ request }) => {
    const page = await request.get('/no-such-page');
    const route = await request.get('/api/no-such-route');

    expect(page.status()).toBe(404);
    expect(page.headers()['content-type']).toMatch(/text\/html/);
    expect(route.status()).toBe(404);
  });

  test('GET /p/{slug} serves the tracking pixel', async ({ request, seed }) => {
    const response = await request.get(`/p/${seed.pixel.slug}`);
    const unknown = await request.get('/p/no-such-pixel');

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toBe('image/gif');
    expect((await response.body()).length).toBeGreaterThan(0);
    expect(unknown.status()).toBe(404);
  });

  test('GET /q/{slug} redirects to the link target', async ({ request, seed }) => {
    const response = await request.get(`/q/${seed.link.slug}`, { maxRedirects: 0 });
    const unknown = await request.get('/q/no-such-link', { maxRedirects: 0 });

    expect([302, 307]).toContain(response.status());
    expect(response.headers().location).toBe(seed.link.url);
    expect(unknown.status()).toBe(404);
  });
});
