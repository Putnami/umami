import { expect, test } from '@playwright/test';
import { uuid } from '../../apps/umami/src/lib/crypto';
import { type Auth, authHeaders, loginViaApi, umamiUser } from './helpers';

// Characterization of collection: the tracker script, loaded by a third-party page,
// posts a pageview and a custom event to /api/send, and the stats reflect them.
// The suite runs with DISABLE_BOT_CHECK set (Playwright user agents are bots).

// The site page is served by the test itself (intercepted, never reaching the server) on the
// app's own origin: Chromium blocks a public origin from loading scripts from localhost.
const SITE_PATH = '/__oracle_site__';

test.describe('Oracle: tracker collection', () => {
  const websiteId = uuid();
  let auth: Auth;

  test.beforeAll(async ({ request }) => {
    auth = await loginViaApi(request);
    const response = await request.post('/api/websites', {
      headers: authHeaders(auth),
      data: {
        id: websiteId,
        createdBy: umamiUser.id,
        name: 'Oracle tracker',
        domain: 'oracle-site.test',
      },
    });

    expect(response.status()).toBe(200);
  });

  test.afterAll(async ({ request }) => {
    await request.delete(`/api/websites/${websiteId}`, { headers: authHeaders(auth) });
  });

  test('a page with the tracker records a pageview and an event', async ({
    page,
    request,
    baseURL,
  }) => {
    await page.route(`${baseURL}${SITE_PATH}/**`, route =>
      route.fulfill({
        contentType: 'text/html',
        body: `<!doctype html><html><head><title>Oracle site</title>
          <script defer src="${baseURL}/script.js" data-website-id="${websiteId}"></script>
          </head><body><button id="cta" data-umami-event="oracle-click">Click</button></body></html>`,
      }),
    );

    const pageview = page.waitForResponse(
      r => r.url() === `${baseURL}/api/send` && r.request().method() === 'POST',
    );

    await page.goto(`${SITE_PATH}/landing?utm_source=oracle`);

    const sent = await pageview;
    expect(sent.status()).toBe(200);
    const body = await sent.json();
    expect(body).toMatchObject({ cache: expect.any(String), sessionId: expect.any(String) });

    const event = page.waitForResponse(
      r =>
        r.url() === `${baseURL}/api/send` &&
        (r.request().postData() ?? '').includes('oracle-click'),
    );
    await page.click('#cta');
    expect((await event).status()).toBe(200);

    const now = Date.now();
    const params = { startAt: String(now - 3600_000), endAt: String(now + 60_000) };

    await expect
      .poll(async () => {
        const stats = await request.get(`/api/websites/${websiteId}/stats`, {
          headers: authHeaders(auth),
          params,
        });
        return (await stats.json()).pageviews;
      })
      .toBeGreaterThanOrEqual(1);

    const metrics = await request.get(`/api/websites/${websiteId}/metrics`, {
      headers: authHeaders(auth),
      params: { ...params, type: 'event' },
    });
    expect(metrics.status()).toBe(200);
    expect(await metrics.json()).toEqual(
      expect.arrayContaining([expect.objectContaining({ x: 'oracle-click' })]),
    );

    const paths = await request.get(`/api/websites/${websiteId}/metrics`, {
      headers: authHeaders(auth),
      params: { ...params, type: 'path' },
    });
    expect(await paths.json()).toEqual(
      expect.arrayContaining([expect.objectContaining({ x: `${SITE_PATH}/landing` })]),
    );
  });

  test('/api/send rejects a payload without a website', async ({ request }) => {
    const response = await request.post('/api/send', {
      data: { type: 'event', payload: { url: '/', hostname: 'oracle-site.test' } },
    });

    expect(response.status()).toBe(400);
  });
});
