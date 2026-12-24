import { expect, test } from '@playwright/test';
import { uuid } from '../../apps/umami/src/lib/crypto';
import { authHeaders, loginPage, loginViaApi, umamiUser } from './helpers';

/**
 * Pages a framework migration must keep rendering: the root redirect, a
 * website's dashboard and its tabs, report pages, team-scoped URLs and the
 * public share page.
 */

const WEBSITE_NAME = 'Pages Website';

test.describe('Pages', () => {
  let websiteId: string;

  test.beforeAll(async ({ request }) => {
    const auth = await loginViaApi(request);
    websiteId = uuid();

    const created = await request.post('/api/websites', {
      headers: authHeaders(auth),
      data: { id: websiteId, createdBy: umamiUser.id, name: WEBSITE_NAME, domain: 'pages.com' },
    });
    expect(created.status()).toBe(200);

    for (const url of ['/', '/pricing', '/docs']) {
      const sent = await request.post('/api/send', {
        headers: { 'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) Chrome/120.0 Safari/537.36' },
        data: {
          type: 'event',
          payload: { website: websiteId, hostname: 'pages.com', url, title: url, language: 'en' },
        },
      });
      expect(sent.status()).toBe(200);
    }
  });

  test.afterAll(async ({ request }) => {
    const auth = await loginViaApi(request);
    await request.delete(`/api/websites/${websiteId}`, { headers: authHeaders(auth) });
  });

  test('the root page sends a logged-out visitor to the login page', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveURL(/\/login$/);
    await expect(page.getByTestId('button-submit')).toBeVisible();
  });

  test('a protected page sends a logged-out visitor to the login page', async ({ page }) => {
    await page.goto(`/websites/${websiteId}`);
    await expect(page).toHaveURL(/\/login/);
  });

  test('the root page sends a logged-in user to the websites list', async ({ page, request }) => {
    await loginPage(page, request);
    await page.goto('/');
    await expect(page).toHaveURL(/\/websites$/);
    await expect(page.getByText(WEBSITE_NAME)).toBeVisible();
  });

  test('the website dashboard shows the website and its pageviews', async ({ page, request }) => {
    await loginPage(page, request);
    await page.goto(`/websites/${websiteId}`);
    await expect(page.getByText(WEBSITE_NAME).first()).toBeVisible();
    await expect(page.getByText('/pricing').first()).toBeVisible();
    await expect(page).toHaveTitle(/Umami/);
  });

  for (const tab of ['events', 'sessions', 'realtime', 'goals', 'funnels', 'settings']) {
    test(`the website ${tab} page renders`, async ({ page, request }) => {
      await loginPage(page, request);
      await page.goto(`/websites/${websiteId}/${tab}`);
      await expect(page).toHaveURL(new RegExp(`/websites/${websiteId}/${tab}$`));
      await expect(page.getByText(WEBSITE_NAME).first()).toBeVisible();
      await expect(page.getByText(/Something went wrong/i)).toHaveCount(0);
    });
  }

  test('a client-side navigation between tabs keeps the layout', async ({ page, request }) => {
    await loginPage(page, request);
    await page.goto(`/websites/${websiteId}`);
    await expect(page.getByText(WEBSITE_NAME).first()).toBeVisible();
    await page.locator(`a[href$="/websites/${websiteId}/events"]`).first().click();
    await expect(page).toHaveURL(new RegExp(`/websites/${websiteId}/events$`));
    await expect(page.getByText(WEBSITE_NAME).first()).toBeVisible();
  });

  test('settings and admin pages render', async ({ page, request }) => {
    await loginPage(page, request);
    await page.goto('/settings');
    await expect(page).toHaveURL(/\/settings\/preferences$/);
    await page.goto('/admin');
    await expect(page).toHaveURL(/\/admin\/users$/);
    await expect(page.getByText(umamiUser.username).first()).toBeVisible();
  });

  test('the public share page shows the website without a login', async ({ page, request }) => {
    const auth = await loginViaApi(request);
    const slug = `pages${Date.now()}`;
    const share = await request.post('/api/share', {
      headers: authHeaders(auth),
      data: {
        entityId: websiteId,
        shareType: 1,
        name: 'Pages share',
        slug,
        parameters: { overview: true, events: true },
      },
    });
    expect(share.status()).toBe(200);

    try {
      await page.goto(`/share/${slug}`);
      await expect(page.getByText(WEBSITE_NAME).first()).toBeVisible();
      await expect(page.getByText('/pricing').first()).toBeVisible();
      await expect(page).not.toHaveURL(/\/login/);
    } finally {
      await request.delete(`/api/share/id/${(await share.json()).id}`, {
        headers: authHeaders(auth),
      });
    }
  });

  test('an unknown share slug shows no website and no login', async ({ page }) => {
    await page.goto('/share/no-such-share-slug');
    await page.waitForLoadState('networkidle');
    await expect(page).toHaveURL(/\/share\/no-such-share-slug$/);
    await expect(page.getByText(WEBSITE_NAME)).toHaveCount(0);
    await expect(page.getByTestId('button-submit')).toHaveCount(0);
  });
});
