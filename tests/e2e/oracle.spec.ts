import { expect, test } from '@playwright/test';
import { uuid } from '../../src/lib/crypto';
import {
  type Auth,
  authHeaders,
  deleteWebsite,
  loginPage,
  loginViaApi,
  umamiUser,
} from './helpers';

/**
 * Characterization of user-visible page behavior that the web framework owns:
 * client-side redirects, document titles, the not-found page, the share page and
 * the website dashboard. Written against the Next.js app before the framework
 * migration; the migrated app must pass it unchanged.
 */

const missingId = '00000000-0000-4000-8000-000000000000';
const websiteName = 'Oracle Website';

test.describe('Pages', () => {
  let auth: Auth;
  const websiteId = uuid();

  test.beforeAll(async ({ request }) => {
    auth = await loginViaApi(request);
    const response = await request.post('/api/websites', {
      headers: authHeaders(auth),
      data: { id: websiteId, createdBy: umamiUser.id, name: websiteName, domain: 'oracle.test' },
    });
    expect(response.status()).toBe(200);
  });

  test.afterAll(async ({ request }) => {
    await deleteWebsite(request, auth, websiteId);
  });

  test('an anonymous visitor of / is sent to the login page', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveURL(/\/login$/);
    await expect(page.getByTestId('button-submit')).toBeVisible();
  });

  test('an anonymous visitor of a protected page is sent to the login page', async ({ page }) => {
    await page.goto('/websites');
    await expect(page).toHaveURL(/\/login/);
  });

  test('a logged-in visitor of / lands on the websites page', async ({ page, request }) => {
    await loginPage(page, request);
    await page.goto('/');
    await expect(page).toHaveURL(/\/websites$/);
    await expect(page.getByText(websiteName)).toBeVisible();
  });

  test('pages set their document title', async ({ page, request }) => {
    await loginPage(page, request);

    for (const [path, title] of [
      ['/login', 'Login | Umami'],
      ['/websites', 'Websites | Umami'],
      ['/dashboard', 'Dashboard | Umami'],
      ['/teams', 'Teams | Umami'],
      ['/boards', 'Boards | Umami'],
      ['/links', 'Links | Umami'],
      ['/pixels', 'Pixels | Umami'],
      ['/admin/users', 'Users | Admin | Umami'],
      ['/admin/websites', 'Websites | Admin | Umami'],
      ['/settings/preferences', 'Preferences | Settings | Umami'],
      ['/settings/profile', 'Profile | Settings | Umami'],
      [`/websites/${websiteId}`, 'Websites | Umami'],
      [`/websites/${websiteId}/events`, 'Events | Umami'],
      [`/websites/${websiteId}/sessions`, 'Sessions | Umami'],
      [`/websites/${websiteId}/realtime`, 'Real-time | Umami'],
      [`/websites/${websiteId}/funnels`, 'Funnels | Umami'],
      [`/websites/${websiteId}/retention`, 'Retention | Umami'],
      [`/websites/${websiteId}/settings`, 'Settings | Umami'],
      [`/websites/${websiteId}/sessions/${missingId}`, 'Session | Umami'],
    ]) {
      await page.goto(path);
      await expect(page, path).toHaveTitle(title);
    }
  });

  test('the website dashboard shows the website and its metrics', async ({ page, request }) => {
    await loginPage(page, request);
    await page.goto(`/websites/${websiteId}`);
    await expect(page.getByText(websiteName).first()).toBeVisible();
    await expect(page.getByText(/Visitors/i).first()).toBeVisible();
  });

  test('team-scoped URLs render the same page', async ({ page, request }) => {
    await loginPage(page, request);
    await page.goto('/teams/abc');
    await expect(page).toHaveURL(/\/teams\/abc\/websites$/);
    await page.goto('/settings');
    await expect(page).toHaveURL(/\/settings\/preferences$/);
    await expect(page).toHaveTitle('Preferences | Settings | Umami');
  });

  test('an unknown page shows the not-found message', async ({ page }) => {
    const response = await page.goto('/no-such-page');
    expect(response?.status()).toBe(404);
    await expect(page.getByText(/Page not found/i)).toBeVisible();
  });

  test('a share page shows the shared website without logging in', async ({ request, page }) => {
    const created = await request.post(`/api/websites/${websiteId}/shares`, {
      headers: authHeaders(auth),
      data: { name: 'Oracle share', parameters: { overview: true } },
    });
    expect(created.status()).toBe(200);
    const { slug } = await created.json();

    await page.goto(`/share/${slug}`);
    await expect(page.getByText(websiteName).first()).toBeVisible();
    await expect(page.getByText(/Visitors/i).first()).toBeVisible();
    await expect(page.getByTestId('button-profile')).toHaveCount(0);
  });

  test('logging out from /logout returns to the login page', async ({ page, request }) => {
    await loginPage(page, request);
    await page.goto('/websites');
    await expect(page.getByText(websiteName)).toBeVisible();
    await page.goto('/logout');
    await expect(page).toHaveURL(/\/login$/);
    await page.goto('/websites');
    await expect(page).toHaveURL(/\/login/);
  });
});
