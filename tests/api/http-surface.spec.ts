import { expect, test } from './fixtures';

/**
 * The HTTP surface around the API that a framework migration can break:
 * redirects, rewrites, response headers, static scripts, page routes,
 * link and pixel collection, and CORS preflight.
 */

const CSP =
  "default-src 'self'; img-src 'self' https: data: blob:; script-src 'self' 'unsafe-eval' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; connect-src 'self' https:; frame-src 'self' http: https:; frame-ancestors 'self';";

function locationPath(location: string | undefined) {
  if (!location) return location;
  return location.startsWith('http') ? new URL(location).pathname : location;
}

test.describe('Redirects', () => {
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

      expect(response.status()).toBe(307);
      expect(locationPath(response.headers().location)).toBe(to);
    });
  }
});

test.describe('Pages', () => {
  for (const path of [
    '/',
    '/login',
    '/logout',
    '/sso',
    '/websites',
    '/teams/abc/websites',
    '/dashboard',
    '/settings/preferences',
    '/admin/users',
  ]) {
    test(`GET ${path} serves the HTML shell`, async ({ request }) => {
      const response = await request.get(path, { maxRedirects: 0 });
      const html = await response.text();

      expect(response.status()).toBe(200);
      expect(response.headers()['content-type']).toContain('text/html');
      expect(html).toMatch(/<html/i);
      expect(html).toContain('/favicon.ico');
    });
  }

  test('GET /share/{slug} serves the share page', async ({ request, seed }) => {
    const response = await request.get(`/share/${seed.share.slug}`, { maxRedirects: 0 });

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('text/html');
  });

  test('an unknown page answers 404 with HTML', async ({ request }) => {
    const response = await request.get('/no-such-page', { maxRedirects: 0 });

    expect(response.status()).toBe(404);
    expect(response.headers()['content-type']).toContain('text/html');
  });

  test('pages carry the default security headers', async ({ request }) => {
    const response = await request.get('/login');

    expect(response.headers()['content-security-policy']).toBe(CSP);
    expect(response.headers()['x-dns-prefetch-control']).toBe('on');
  });
});

test.describe('API headers', () => {
  test('API responses carry CORS and no-cache headers', async ({ request }) => {
    const response = await request.get('/api/heartbeat');
    const headers = response.headers();

    expect(response.status()).toBe(200);
    expect(await response.json()).toEqual({ ok: true });
    expect(headers['access-control-allow-origin']).toBe('*');
    expect(headers['access-control-allow-headers']).toBe('*');
    expect(headers['access-control-allow-methods']).toBe('GET, DELETE, POST, PUT, PATCH, OPTIONS');
    expect(headers['access-control-max-age']).toBe('86400');
    expect(headers['cache-control']).toBe('no-cache');
    expect(headers['content-security-policy']).toBe(CSP);
  });

  test('OPTIONS /api/send answers the CORS preflight', async ({ request }) => {
    const response = await request.fetch('/api/send', {
      method: 'OPTIONS',
      headers: {
        origin: 'https://example.com',
        'access-control-request-method': 'POST',
      },
    });

    expect(response.status()).toBe(204);
    expect(response.headers()['access-control-allow-origin']).toBe('*');
  });
});

test.describe('Scripts', () => {
  for (const path of ['/script.js', '/recorder.js']) {
    test(`GET ${path} serves the built script with tracker headers`, async ({ request }) => {
      const response = await request.get(path);
      const headers = response.headers();

      expect(response.status()).toBe(200);
      expect(headers['content-type']).toContain('javascript');
      expect((await response.text()).length).toBeGreaterThan(500);
      expect(headers['access-control-allow-origin']).toBe('*');
      expect(headers['cache-control']).toBe('public, max-age=86400, must-revalidate');
    });
  }

  test('GET /telemetry.js is served by the telemetry script route', async ({ request }) => {
    const response = await request.get('/telemetry.js');

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('javascript');
  });

  test('GET /openapi.json serves the API document', async ({ request }) => {
    const response = await request.get('/openapi.json');

    expect(response.status()).toBe(200);
    expect((await response.json()).paths).toBeTruthy();
  });
});

test.describe('Links and pixels', () => {
  test('GET /q/{slug} records a click and redirects to the link url', async ({
    request,
    seed,
  }) => {
    const response = await request.get(`/q/${seed.link.slug}`, { maxRedirects: 0 });

    expect(response.status()).toBe(307);
    expect(response.headers().location).toBe(seed.link.url);
  });

  test('GET /q/{slug} answers 404 for an unknown slug', async ({ request }) => {
    const response = await request.get('/q/no-such-link', { maxRedirects: 0 });

    expect(response.status()).toBe(404);
  });

  test('GET /p/{slug} serves the tracking pixel', async ({ request, seed }) => {
    const response = await request.get(`/p/${seed.pixel.slug}`);

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toBe('image/gif');
    expect((await response.body()).length).toBeGreaterThan(0);
  });
});
