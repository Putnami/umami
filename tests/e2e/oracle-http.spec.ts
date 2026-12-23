import { expect, test } from '@playwright/test';

// Characterization of the HTTP behavior that next.config.ts and the router provide:
// redirects, rewrites, response headers, static files and the not-found status.
// A migration away from Next.js must keep these as they are.

test.describe('Oracle: redirects', () => {
  const cases: [string, string][] = [
    ['/settings', '/settings/preferences'],
    ['/admin', '/admin/users'],
    ['/teams/abc', '/teams/abc/websites'],
    ['/teams/abc/settings', '/teams/abc/settings/preferences'],
    ['/teams/abc/dashboard', '/dashboard'],
    ['/teams/abc/dashboard/edit', '/dashboard/edit'],
  ];

  for (const [from, to] of cases) {
    test(`${from} redirects to ${to}`, async ({ request }) => {
      const response = await request.get(from, { maxRedirects: 0 });

      expect(response.status()).toBe(307);
      expect(new URL(response.headers().location, 'http://x').pathname).toBe(to);
    });
  }
});

test.describe('Oracle: rewrites', () => {
  test('/teams/:teamId/* serves the page without redirecting', async ({ request }) => {
    const response = await request.get('/teams/abc/websites', { maxRedirects: 0 });

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('text/html');
  });

  test('/telemetry.js is served by the telemetry script route', async ({ request }) => {
    const response = await request.get('/telemetry.js');

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('javascript');
  });
});

test.describe('Oracle: headers', () => {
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
    expect(headers['content-security-policy']).toContain("default-src 'self'");
  });

  test('a CORS preflight to /api/send succeeds with the CORS headers', async ({ request }) => {
    const response = await request.fetch('/api/send', {
      method: 'OPTIONS',
      headers: {
        Origin: 'https://example.com',
        'Access-Control-Request-Method': 'POST',
      },
    });
    const headers = response.headers();

    expect(response.status()).toBeLessThan(300);
    expect(headers['access-control-allow-origin']).toBe('*');
    expect(headers['access-control-allow-methods']).toContain('POST');
  });

  test('pages carry the content security policy', async ({ request }) => {
    const response = await request.get('/login');
    const headers = response.headers();

    expect(response.status()).toBe(200);
    expect(headers['x-dns-prefetch-control']).toBe('on');
    expect(headers['content-security-policy']).toContain("frame-ancestors 'self'");
  });

  for (const script of ['/script.js', '/recorder.js']) {
    test(`${script} is served as JavaScript with tracker headers`, async ({ request }) => {
      const response = await request.get(script);
      const headers = response.headers();

      expect(response.status()).toBe(200);
      expect(headers['content-type']).toContain('javascript');
      expect(headers['access-control-allow-origin']).toBe('*');
      expect(headers['cache-control']).toBe('public, max-age=86400, must-revalidate');
      expect((await response.text()).length).toBeGreaterThan(1000);
    });
  }
});

test.describe('Oracle: static files and errors', () => {
  for (const file of [
    '/favicon.ico',
    '/site.webmanifest',
    '/robots.txt',
    '/intl/messages/en-US.json',
  ]) {
    test(`${file} is served`, async ({ request }) => {
      const response = await request.get(file);

      expect(response.status()).toBe(200);
    });
  }

  test('an unknown page answers 404 with the not-found page', async ({ page }) => {
    const response = await page.goto('/this-page-does-not-exist');

    expect(response?.status()).toBe(404);
    await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible();
  });

  test('an unknown API route answers 404', async ({ request }) => {
    const response = await request.get('/api/this-route-does-not-exist');

    expect(response.status()).toBe(404);
  });
});
