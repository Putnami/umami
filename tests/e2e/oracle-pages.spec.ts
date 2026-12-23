import { type APIRequestContext, expect, type Page, test } from '@playwright/test';
import { uuid } from '../../apps/umami/src/lib/crypto';
import { type Auth, authHeaders, loginPage, loginViaApi, umamiUser } from './helpers';

// Characterization of the pages: each route renders its page with its document title,
// inside the app shell, without the not-found or error pages; and the navigation rules
// (root redirect, login gate, logout) hold.

const websiteId = uuid();

async function createWebsite(request: APIRequestContext, auth: Auth) {
  const response = await request.post('/api/websites', {
    headers: authHeaders(auth),
    data: { id: websiteId, createdBy: umamiUser.id, name: 'Oracle pages', domain: 'oracle.test' },
  });

  expect(response.status()).toBe(200);
}

async function expectPage(page: Page, path: string, title: string) {
  const response = await page.goto(path);

  expect(response?.status(), path).toBe(200);
  await expect(page).toHaveTitle(title);
  await expect(page.getByTestId('button-profile').first()).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Page not found' })).toHaveCount(0);
  await expect(page.getByRole('alert').filter({ hasText: 'Something went wrong' })).toHaveCount(0);
}

test.describe('Oracle: pages', () => {
  let auth: Auth;

  test.beforeAll(async ({ request }) => {
    await createWebsite(request, await loginViaApi(request));
  });

  test.afterAll(async ({ request }) => {
    const admin = await loginViaApi(request);
    await request.delete(`/api/websites/${websiteId}`, { headers: authHeaders(admin) });
  });

  test.beforeEach(async ({ page, request }) => {
    auth = await loginPage(page, request);
  });

  const globalPages: [string, string][] = [
    ['/websites', 'Websites | Umami'],
    ['/teams', 'Teams | Umami'],
    ['/dashboard', 'Dashboard | Umami'],
    ['/boards', 'Boards | Umami'],
    ['/links', 'Links | Umami'],
    ['/pixels', 'Pixels | Umami'],
    ['/settings/preferences', 'Preferences | Settings | Umami'],
    ['/settings/profile', 'Profile | Settings | Umami'],
    ['/settings/websites', 'Websites | Settings | Umami'],
    ['/settings/teams', 'Teams | Settings | Umami'],
    ['/settings/api-keys', 'API keys | Settings | Umami'],
    ['/admin/users', 'Users | Admin | Umami'],
    ['/admin/websites', 'Websites | Admin | Umami'],
    ['/admin/teams', 'Teams | Admin | Umami'],
  ];

  for (const [path, title] of globalPages) {
    test(`${path} renders "${title}"`, async ({ page }) => {
      await expectPage(page, path, title);
    });
  }

  const websitePages: [string, string][] = [
    ['', 'Websites | Umami'],
    ['/realtime', 'Real-time | Umami'],
    ['/events', 'Events | Umami'],
    ['/sessions', 'Sessions | Umami'],
    ['/compare', 'Compare | Umami'],
    ['/breakdown', 'Insights | Umami'],
    ['/funnels', 'Funnels | Umami'],
    ['/goals', 'Goals | Umami'],
    ['/journeys', 'Journeys | Umami'],
    ['/retention', 'Retention | Umami'],
    ['/utm', 'UTM Parameters | Umami'],
    ['/revenue', 'Revenue | Umami'],
    ['/attribution', 'Attribution | Umami'],
    ['/performance', 'Performance | Umami'],
    ['/settings', 'Settings | Umami'],
  ];

  for (const [suffix, title] of websitePages) {
    test(`/websites/:id${suffix} renders "${title}"`, async ({ page }) => {
      await expectPage(page, `/websites/${websiteId}${suffix}`, title);
      await expect(page.getByText('Oracle pages').first()).toBeVisible();
    });
  }

  test('/teams/:teamId/websites renders the websites page of the team', async ({
    page,
    request,
  }) => {
    const team = await request.post('/api/teams', {
      headers: authHeaders(auth),
      data: { name: `oracle-team-${uuid().slice(0, 8)}` },
    });
    const { id: teamId } = await team.json();

    await expectPage(page, `/teams/${teamId}/websites`, 'Websites | Umami');
    await expect(page).toHaveURL(new RegExp(`/teams/${teamId}/websites$`));

    await request.delete(`/api/teams/${teamId}`, { headers: authHeaders(auth) });
  });

  test('a session id in the sessions page opens the session modal', async ({ page }) => {
    await page.goto(`/websites/${websiteId}/sessions?session=${uuid()}`);
    await expect(page.getByRole('dialog')).toBeVisible();
  });

  test('client navigation between website sections keeps the shell', async ({ page }) => {
    await page.goto(`/websites/${websiteId}`);
    await expect(page.getByText('Oracle pages').first()).toBeVisible();
    await page.locator(`a[href$="/websites/${websiteId}/events"]`).first().click();
    await expect(page).toHaveURL(new RegExp(`/websites/${websiteId}/events$`));
    await expect(page.getByTestId('button-profile').first()).toBeVisible();
  });

  test('the root page sends a logged-in user to the websites page', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveURL(/\/websites$/);
  });

  test('logout ends on the login page and drops the token', async ({ page }) => {
    await page.goto('/websites');
    await expect(page.getByTestId('button-profile').first()).toBeVisible();
    await page.goto('/logout');
    await expect(page).toHaveURL(/\/login$/);
    expect(await page.evaluate(() => window.localStorage.getItem('umami.auth'))).toBeNull();
  });
});

test.describe('Oracle: login gate', () => {
  test('the root page sends a visitor to the login page', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveURL(/\/login$/);
    await expect(page).toHaveTitle('Login | Umami');
  });

  test('a protected page sends a visitor to the login page', async ({ page }) => {
    await page.goto('/websites');
    await expect(page).toHaveURL(/\/login$/);
  });

  test('logging in through the form lands on the websites page', async ({ page }) => {
    await page.goto('/login');
    await page.getByTestId('input-username').locator('input').fill(umamiUser.username);
    await page.getByTestId('input-password').locator('input').fill(umamiUser.password);
    await page.getByTestId('button-submit').click();
    await expect(page).toHaveURL(/\/websites$/);
    await expect(page).toHaveTitle('Websites | Umami');
  });
});
