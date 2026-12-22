import { expect, test } from '@playwright/test';
import { uuid } from '../../apps/umami/src/lib/crypto';
import { type Auth, authHeaders, deleteWebsite, loginViaApi, umamiUser } from './helpers';

// Characterization of the HTTP behavior that the configuration of the app (redirects,
// rewrites, headers) and its non-API routes give, which the API suite does not pin.

const redirects: [string, string][] = [
  ['/settings', '/settings/preferences'],
  ['/admin', '/admin/users'],
  ['/teams/abc/settings', '/teams/abc/settings/preferences'],
  ['/teams/abc/dashboard', '/dashboard'],
  ['/teams/abc/dashboard/edit', '/dashboard/edit'],
  ['/teams/abc', '/teams/abc/websites'],
];

test.describe('Redirects', () => {
  for (const [from, to] of redirects) {
    test(`${from} redirects to ${to}`, async ({ request, baseURL }) => {
      const response = await request.get(from, { maxRedirects: 0 });

      expect([302, 303, 307]).toContain(response.status());
      expect(new URL(response.headers().location, baseURL).pathname).toBe(to);
    });
  }
});

test.describe('Rewrites and static files', () => {
  test('/teams/:teamId/* serves the page without the team prefix', async ({ request }) => {
    const response = await request.get('/teams/abc/websites', { maxRedirects: 0 });

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('text/html');
  });

  test('/telemetry.js serves the telemetry script', async ({ request }) => {
    const response = await request.get('/telemetry.js');

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('javascript');
  });

  for (const script of ['/script.js', '/recorder.js']) {
    test(`${script} serves the built script with CORS and cache headers`, async ({ request }) => {
      const response = await request.get(script);
      const headers = response.headers();

      expect(response.status()).toBe(200);
      expect(headers['content-type']).toContain('javascript');
      expect(headers['access-control-allow-origin']).toBe('*');
      expect(headers['cache-control']).toBe('public, max-age=86400, must-revalidate');
      expect((await response.text()).length).toBeGreaterThan(500);
    });
  }

  for (const file of ['/favicon.ico', '/intl/messages/en-US.json', '/site.webmanifest']) {
    test(`${file} is served from public/`, async ({ request }) => {
      const response = await request.get(file);

      expect(response.status()).toBe(200);
    });
  }

  test('/openapi.json serves the API description', async ({ request }) => {
    const response = await request.get('/openapi.json');

    expect(response.status()).toBe(200);
    expect(Object.keys((await response.json()).paths).length).toBeGreaterThan(100);
  });
});

test.describe('Headers', () => {
  test('API responses carry the CORS and cache headers', async ({ request }) => {
    const response = await request.get('/api/heartbeat');
    const headers = response.headers();

    expect(response.status()).toBe(200);
    expect(headers['access-control-allow-origin']).toBe('*');
    expect(headers['cache-control']).toBe('no-cache');
  });

  test('a CORS preflight on /api/send succeeds', async ({ request }) => {
    const response = await request.fetch('/api/send', {
      method: 'OPTIONS',
      headers: { Origin: 'https://example.com', 'Access-Control-Request-Method': 'POST' },
    });
    const headers = response.headers();

    expect(response.status()).toBeLessThan(300);
    expect(headers['access-control-allow-origin']).toBe('*');
    expect(headers['access-control-allow-methods']).toContain('POST');
    expect(headers['access-control-allow-headers']).toBe('*');
    expect(headers['access-control-max-age']).toBe('86400');
  });

  test('pages carry the content security policy', async ({ request }) => {
    const response = await request.get('/login');
    const headers = response.headers();

    expect(response.status()).toBe(200);
    expect(headers['content-type']).toContain('text/html');
    expect(headers['content-security-policy']).toContain("default-src 'self'");
    expect(headers['content-security-policy']).toContain("frame-ancestors 'self'");
    expect(headers['x-dns-prefetch-control']).toBe('on');
  });

  test('an unknown page answers 404 with HTML', async ({ request }) => {
    const response = await request.get('/this-page-does-not-exist');

    expect(response.status()).toBe(404);
    expect(response.headers()['content-type']).toContain('text/html');
  });

  test('an unknown API route answers 404', async ({ request }) => {
    const response = await request.get('/api/this-route-does-not-exist');

    expect(response.status()).toBe(404);
  });
});

test.describe('Tracker collection, pixels and links', () => {
  let auth: Auth;
  const websiteId = uuid();

  test.beforeAll(async ({ request }) => {
    auth = await loginViaApi(request);
    const response = await request.post('/api/websites', {
      headers: authHeaders(auth),
      data: { id: websiteId, createdBy: umamiUser.id, name: 'Oracle', domain: 'oracle.test' },
    });
    expect(response.status()).toBe(200);
  });

  test.afterAll(async ({ request }) => {
    await deleteWebsite(request, auth, websiteId);
  });

  test('the tracker payload sent to /api/send is recorded', async ({ request }) => {
    const send = await request.post('/api/send', {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36',
      },
      data: {
        type: 'event',
        payload: {
          website: websiteId,
          hostname: 'oracle.test',
          url: '/oracle-page',
          title: 'Oracle',
          language: 'en-US',
          screen: '1920x1080',
        },
      },
    });

    expect(send.status()).toBe(200);
    const body = await send.json();
    expect(typeof body.cache).toBe('string');
    expect(typeof body.sessionId).toBe('string');

    const now = Date.now();
    const metrics = await request.get(`/api/websites/${websiteId}/metrics`, {
      headers: authHeaders(auth),
      params: { startAt: now - 3_600_000, endAt: now + 60_000, type: 'path' },
    });

    expect(metrics.status()).toBe(200);
    expect(await metrics.json()).toEqual(
      expect.arrayContaining([expect.objectContaining({ x: '/oracle-page', y: 1 })]),
    );
  });

  test('/p/:slug serves the pixel image and /q/:slug redirects to the link', async ({
    request,
  }) => {
    const slug = `oracle${Date.now()}`;
    const pixel = await request.post('/api/pixels', {
      headers: authHeaders(auth),
      data: { name: 'Oracle pixel', slug },
    });
    expect(pixel.status()).toBe(200);
    const link = await request.post('/api/links', {
      headers: authHeaders(auth),
      data: { name: 'Oracle link', url: 'https://umami.is/oracle', slug },
    });
    expect(link.status()).toBe(200);

    const image = await request.get(`/p/${slug}`);
    expect(image.status()).toBe(200);
    expect(image.headers()['content-type']).toBe('image/gif');

    const redirect = await request.get(`/q/${slug}`, { maxRedirects: 0 });
    expect([302, 307]).toContain(redirect.status());
    expect(redirect.headers().location).toBe('https://umami.is/oracle');

    expect((await request.get('/p/oracle-missing-slug')).status()).toBe(404);
    expect((await request.get('/q/oracle-missing-slug', { maxRedirects: 0 })).status()).toBe(
      404,
    );

    await request.delete(`/api/pixels/${(await pixel.json()).id}`, { headers: authHeaders(auth) });
    await request.delete(`/api/links/${(await link.json()).id}`, { headers: authHeaders(auth) });
  });
});
