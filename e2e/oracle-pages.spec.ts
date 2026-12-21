import { expect, type Page, test } from '@playwright/test';
import { uuid } from '../apps/umami/src/lib/crypto';
import { authHeaders, loginPage, loginViaApi, umamiUser } from './helpers';

/**
 * Characterization of page-level behavior the framework provides: client redirects from the root,
 * document titles from page metadata, configured redirects and rewrites in the browser, dynamic
 * route segments, the not-found page and the public share page.
 */

async function expectNoErrorBoundary(page: Page) {
  await expect(page.getByText('Something went wrong.')).toHaveCount(0);
}

test.describe('Oracle: pages', () => {
  test('the root page sends an anonymous visitor to the login page', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveURL(/\/login$/);
    await expect(page).toHaveTitle('Login | Umami');
    await expect(page.getByTestId('input-username')).toBeVisible();
  });

  test('the root page sends a logged-in user to the websites page', async ({ page, request }) => {
    await loginPage(page, request);
    await page.goto('/');
    await expect(page).toHaveURL(/\/websites$/);
    await expect(page).toHaveTitle('Websites | Umami');
  });

  test('configured redirects work in the browser', async ({ page, request }) => {
    await loginPage(page, request);

    await page.goto('/settings');
    await expect(page).toHaveURL(/\/settings\/preferences$/);
    await expect(page).toHaveTitle('Preferences | Settings | Umami');

    await page.goto('/admin');
    await expect(page).toHaveURL(/\/admin\/users$/);
    await expect(page).toHaveTitle('Users | Admin | Umami');
  });

  test('the not-found page renders for an unknown path', async ({ page }) => {
    const response = await page.goto('/no-such-page');

    expect(response?.status()).toBe(404);
    await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible();
  });

  test.describe('with a website', () => {
    let websiteId = '';
    let shareId = '';
    let slug = '';
    const name = `Oracle Website ${uuid().slice(0, 8)}`;

    test.beforeAll(async ({ request }) => {
      const auth = await loginViaApi(request);
      websiteId = uuid();

      const website = await request.post('/api/websites', {
        headers: authHeaders(auth),
        data: { id: websiteId, createdBy: umamiUser.id, name, domain: 'oracle.example.com' },
      });
      expect(website.status()).toBe(200);

      const share = await request.post(`/api/websites/${websiteId}/shares`, {
        headers: authHeaders(auth),
        data: { name: 'Oracle share', parameters: { overview: true, events: true } },
      });
      expect(share.status()).toBe(200);
      ({ id: shareId, slug } = await share.json());

      // A pageview, so the overview has something to show.
      const sent = await request.post('/api/send', {
        headers: { 'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) Chrome/120.0 Safari/537.36' },
        data: {
          type: 'event',
          payload: {
            website: websiteId,
            hostname: 'oracle.example.com',
            url: '/oracle',
            title: 'Oracle',
            language: 'en-US',
            screen: '1920x1080',
          },
        },
      });
      expect(sent.status()).toBe(200);
    });

    test.afterAll(async ({ request }) => {
      const auth = await loginViaApi(request);

      if (shareId) {
        await request.delete(`/api/share/id/${shareId}`, { headers: authHeaders(auth) });
      }

      if (websiteId) {
        await request.delete(`/api/websites/${websiteId}`, { headers: authHeaders(auth) });
      }
    });

    test('website pages render under their dynamic segment', async ({ page, request }) => {
      await loginPage(page, request);

      const pages: [string, string][] = [
        ['', 'Websites | Umami'],
        ['/events', 'Events | Umami'],
        ['/sessions', 'Sessions | Umami'],
        ['/realtime', 'Real-time | Umami'],
        ['/funnels', 'Funnels | Umami'],
        ['/settings', 'Settings | Umami'],
      ];

      for (const [path, title] of pages) {
        await page.goto(`/websites/${websiteId}${path}`);
        await expect(page, path).toHaveTitle(title);
        await expect(page.getByText(name).first(), path).toBeVisible();
        await expectNoErrorBoundary(page);
      }
    });

    test('the overview shows the recorded pageview', async ({ page, request }) => {
      await loginPage(page, request);
      await page.goto(`/websites/${websiteId}`);
      await expect(page.getByText('/oracle').first()).toBeVisible();
    });

    test('the public share page renders without a login', async ({ page }) => {
      await page.goto(`/share/${slug}`);
      await expect(page.getByText(name).first()).toBeVisible();
      await expect(page.getByText('/oracle').first()).toBeVisible();
      await expectNoErrorBoundary(page);
      await expect(page).not.toHaveURL(/\/login/);
    });

    test('an unknown share slug does not render a website', async ({ page }) => {
      await page.goto('/share/no-such-share-slug');
      await expect(page.getByText(name)).toHaveCount(0);
      await expect(page).not.toHaveURL(/\/login/);
    });
  });
});
