import { expect, test } from '@playwright/test';
import { uuid } from '../../src/lib/crypto';
import { authHeaders, loginViaApi } from './helpers';

/**
 * HTTP contract of the server outside the route handlers' own bodies: redirects, rewrites,
 * response headers, static scripts, page status codes and the collection endpoint as the
 * tracker calls it. These pin what a framework change must keep.
 */

const noRedirect = { maxRedirects: 0 };

test.describe('Oracle: redirects', () => {
  const cases: [string, string][] = [
    ['/settings', '/settings/preferences'],
    ['/admin', '/admin/users'],
    ['/teams/abc/dashboard', '/dashboard'],
    ['/teams/abc/dashboard/edit', '/dashboard/edit'],
    ['/teams/abc', '/teams/abc/websites'],
    ['/teams/abc/settings', '/teams/abc/settings/preferences'],
  ];

  for (const [source, destination] of cases) {
    test(`${source} redirects temporarily to ${destination}`, async ({ request }) => {
      const response = await request.get(source, noRedirect);

      expect(response.status()).toBe(307);
      expect(new URL(response.headers().location, 'http://x').pathname).toBe(destination);
    });
  }
});

test.describe('Oracle: pages', () => {
  for (const path of [
    '/',
    '/login',
    '/logout',
    '/sso',
    '/websites',
    '/dashboard',
    '/settings/preferences',
    '/admin/users',
    '/teams/abc/websites',
    '/share/any-slug',
  ]) {
    test(`${path} serves an HTML page`, async ({ request }) => {
      const response = await request.get(path, noRedirect);

      expect(response.status()).toBe(200);
      expect(response.headers()['content-type']).toMatch(/^text\/html/);
      expect(await response.text()).toMatch(/<html/i);
    });
  }

  test('an unknown page answers 404 with HTML', async ({ request }) => {
    const response = await request.get('/no-such-page', noRedirect);

    expect(response.status()).toBe(404);
    expect(response.headers()['content-type']).toMatch(/^text\/html/);
  });

  test('an unknown API route answers 404', async ({ request }) => {
    const response = await request.get('/api/no-such-route', noRedirect);

    expect(response.status()).toBe(404);
  });

  test('pages carry the security headers', async ({ request }) => {
    const response = await request.get('/login');
    const headers = response.headers();

    expect(headers['x-dns-prefetch-control']).toBe('on');
    expect(headers['content-security-policy']).toContain("default-src 'self'");
    expect(headers['content-security-policy']).toContain("frame-ancestors 'self'");
  });
});

test.describe('Oracle: API headers', () => {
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

  test('a CORS preflight on an API route succeeds', async ({ request }) => {
    const response = await request.fetch('/api/send', {
      method: 'OPTIONS',
      headers: {
        Origin: 'https://example.com',
        'Access-Control-Request-Method': 'POST',
      },
    });

    expect(response.status()).toBeLessThan(300);
    expect(response.headers()['access-control-allow-origin']).toBe('*');
  });
});

test.describe('Oracle: scripts', () => {
  test('/script.js serves the tracker', async ({ request }) => {
    const response = await request.get('/script.js');

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toMatch(/javascript/);
    expect(await response.text()).toContain('website-id');
  });

  test('/recorder.js serves the recorder', async ({ request }) => {
    const response = await request.get('/recorder.js');

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toMatch(/javascript/);
    expect((await response.text()).length).toBeGreaterThan(1000);
  });

  test('/telemetry.js is served by the telemetry script route', async ({ request }) => {
    const response = await request.get('/telemetry.js');

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toMatch(/javascript/);
  });

  test('/openapi.json serves the API document', async ({ request }) => {
    const response = await request.get('/openapi.json');

    expect(response.status()).toBe(200);
    expect((await response.json()).paths).toBeTruthy();
  });

  test('/favicon.ico is served', async ({ request }) => {
    const response = await request.get('/favicon.ico');

    expect(response.status()).toBe(200);
  });
});

test.describe('Oracle: collection as the tracker sends it', () => {
  test('a pageview sent by /api/send shows in the website stats', async ({ request }) => {
    const auth = await loginViaApi(request);
    const websiteId = uuid();
    const created = await request.post('/api/websites', {
      headers: authHeaders(auth),
      data: { id: websiteId, name: 'Oracle collect', domain: 'oracle-collect.test' },
    });
    expect(created.status()).toBe(200);

    const send = await request.post('/api/send', {
      headers: {
        'Content-Type': 'application/json',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36',
      },
      data: {
        type: 'event',
        payload: {
          website: websiteId,
          hostname: 'oracle-collect.test',
          url: '/oracle-page',
          title: 'Oracle',
          language: 'en-US',
          screen: '1920x1080',
          referrer: '',
        },
      },
    });
    expect(send.status()).toBe(200);
    const sent = await send.json();
    expect(typeof sent.cache).toBe('string');
    expect(sent.websiteId ?? websiteId).toBe(websiteId);

    const endAt = Date.now() + 60_000;
    const startAt = endAt - 3_600_000;
    const stats = await request.get(`/api/websites/${websiteId}/stats`, {
      headers: authHeaders(auth),
      params: { startAt, endAt },
    });
    expect(stats.status()).toBe(200);
    const body = await stats.json();
    expect(Number(body.pageviews?.value ?? body.pageviews)).toBe(1);

    const metrics = await request.get(`/api/websites/${websiteId}/metrics`, {
      headers: authHeaders(auth),
      params: { startAt, endAt, type: 'path' },
    });
    expect(metrics.status()).toBe(200);
    expect(await metrics.json()).toEqual([expect.objectContaining({ x: '/oracle-page', y: 1 })]);

    await request.delete(`/api/websites/${websiteId}`, { headers: authHeaders(auth) });
  });
});
