import { expect, test } from '@playwright/test';
import { uuid } from '../../apps/umami/src/lib/crypto';
import { type Auth, authHeaders, deleteWebsite, loginPage, loginViaApi, umamiUser } from './helpers';

// Characterization of the pages: each one renders, with its document title and heading, for a
// logged-in admin; the logged-out redirects; the not-found page; and a public share page.

// A fixed id: test titles are computed in each worker and must match.
const W = '0a000000-0000-4000-8000-0000000000a1';
const U = umamiUser.id;
const NAME = 'Oracle Pages Website';

// [path, document title, first heading (null: not pinned)]
const pages: [string, string, string | null][] = [
  [`/websites`, "Websites | Umami", `Websites`],
  [`/websites/${W}`, "Websites | Umami", `${NAME}`],
  [`/dashboard`, "Dashboard | Umami", `Dashboard`],
  [`/boards`, "Boards | Umami", `Boards`],
  [`/links`, "Links | Umami", `Links`],
  [`/pixels`, "Pixels | Umami", `Pixels`],
  [`/teams`, "Teams | Umami", `Teams`],
  [`/settings/preferences`, "Preferences | Settings | Umami", `Preferences`],
  [`/settings/profile`, "Profile | Settings | Umami", `Profile`],
  [`/settings/security`, "Security | Settings | Umami", `Security`],
  [`/settings/api-keys`, "API keys | Settings | Umami", `API keys`],
  [`/settings/teams`, "Teams | Settings | Umami", `Teams`],
  [`/settings/websites`, "Websites | Settings | Umami", `Websites`],
  [`/settings/websites/${W}`, "Website | Settings | Umami", `${NAME}`],
  [`/admin/users`, "Users | Admin | Umami", `Users`],
  [`/admin/users/${U}`, "User | Admin | Umami", null],
  [`/admin/websites`, "Websites | Admin | Umami", `Websites`],
  [`/admin/websites/${W}`, "Website | Admin | Umami", `${NAME}`],
  [`/admin/teams`, "Teams | Admin | Umami", `Teams`],
  [`/admin/security`, "Security | Admin | Umami", `Security`],
  [`/sso`, "Umami", null],
  [`/console/${W}`, "Test Console | Umami", null],
  [`/websites/${W}/attribution`, "Attribution | Umami", `${NAME}`],
  [`/websites/${W}/breakdown`, "Insights | Umami", `${NAME}`],
  [`/websites/${W}/cohorts`, "Cohorts | Umami", `${NAME}`],
  [`/websites/${W}/compare`, "Compare | Umami", `${NAME}`],
  [`/websites/${W}/errors`, "Errors | Umami", `${NAME}`],
  [`/websites/${W}/events`, "Events | Umami", `${NAME}`],
  [`/websites/${W}/funnels`, "Funnels | Umami", `${NAME}`],
  [`/websites/${W}/goals`, "Goals | Umami", `${NAME}`],
  [`/websites/${W}/google-ads`, "Ads | Umami", `Page not found`],
  [`/websites/${W}/heatmaps`, "Heatmaps | Umami", `${NAME}`],
  [`/websites/${W}/journeys`, "Journeys | Umami", `${NAME}`],
  [`/websites/${W}/performance`, "Performance | Umami", `${NAME}`],
  [`/websites/${W}/realtime`, "Real-time | Umami", `${NAME}`],
  [`/websites/${W}/replays`, "Replays | Umami", `${NAME}`],
  [`/websites/${W}/retention`, "Retention | Umami", `${NAME}`],
  [`/websites/${W}/revenue`, "Revenue | Umami", `${NAME}`],
  [`/websites/${W}/search-console`, "Searches | Umami", `Page not found`],
  [`/websites/${W}/segments`, "Segments | Umami", `${NAME}`],
  [`/websites/${W}/sessions`, "Sessions | Umami", `${NAME}`],
  [`/websites/${W}/settings`, "Settings | Umami", `${NAME}`],
  [`/websites/${W}/utm`, "UTM Parameters | Umami", `${NAME}`],
];

test.describe('Pages for a logged-in admin', () => {
  test.describe.configure({ mode: 'serial' });
  let auth: Auth;

  test.beforeAll(async ({ request }) => {
    auth = await loginViaApi(request);
    // Left over by an interrupted run.
    await request.delete(`/api/websites/${W}`, { headers: authHeaders(auth) });
    const response = await request.post('/api/websites', {
      headers: authHeaders(auth),
      data: { id: W, createdBy: U, name: NAME, domain: 'oracle-pages.test' },
    });
    expect(response.status()).toBe(200);
  });

  test.afterAll(async ({ request }) => {
    await deleteWebsite(request, auth, W);
  });

  for (const [path, title, heading] of pages) {
    test(`${path} renders`, async ({ page, request }) => {
      await loginPage(page, request);
      const response = await page.goto(path);

      expect(response?.status()).toBe(200);
      await expect(page).toHaveTitle(title);
      await expect(page).toHaveURL(new RegExp(`${path.replace(/[?]/g, '\\?')}$`));

      if (heading) {
        await expect(page.locator('h1,h2').first()).toHaveText(heading);
      }

      await expect(page.getByRole('alert').filter({ hasText: /error/i })).toHaveCount(0);
    });
  }

  test('/ sends a logged-in user to the websites', async ({ page, request }) => {
    await loginPage(page, request);
    await page.goto('/');
    await expect(page).toHaveURL(/\/websites$/);
  });

  test('/login sends a logged-in user to the websites', async ({ page, request }) => {
    await loginPage(page, request);
    await page.goto('/login');
    await expect(page).toHaveURL(/\/websites$/);
  });

  test('/teams/:teamId/websites shows the websites of the team', async ({ page, request }) => {
    const auth = await loginPage(page, request);
    const team = await request.post('/api/teams', {
      headers: authHeaders(auth),
      data: { name: 'Oracle Pages Team' },
    });
    expect(team.status()).toBe(200);
    const [{ id: teamId }] = await team.json();

    await page.goto(`/teams/${teamId}/websites`);
    await expect(page).toHaveURL(new RegExp(`/teams/${teamId}/websites$`));
    await expect(page).toHaveTitle('Websites | Umami');
    await expect(page.locator('h1,h2').first()).toHaveText('Websites');

    await request.delete(`/api/teams/${teamId}`, { headers: authHeaders(auth) });
  });

  test('the website session modal opens from the URL', async ({ page, request }) => {
    await loginPage(page, request);
    await page.goto(`/websites/${W}/sessions?session=${uuid()}`);
    await expect(page.getByRole('dialog')).toBeVisible();
  });
});

test.describe('Pages for a logged-out visitor', () => {
  test('the login page renders its form', async ({ page }) => {
    await page.goto('/login');
    await expect(page).toHaveTitle('Login | Umami');
    await expect(page.getByTestId('input-username').getByRole('textbox')).toBeVisible();
    await expect(page.getByTestId('input-password').getByRole('textbox')).toBeVisible();
  });

  for (const path of ['/', '/websites', `/websites/${W}/events`, '/settings/profile']) {
    test(`${path} sends a logged-out visitor to /login`, async ({ page }) => {
      await page.goto(path);
      await expect(page).toHaveURL(/\/login$/);
    });
  }

  test('/logout ends on /login', async ({ page }) => {
    await page.goto('/logout');
    await expect(page).toHaveURL(/\/login$/);
  });

  test('an unknown page shows the not-found page', async ({ page }) => {
    const response = await page.goto('/this-page-does-not-exist');
    expect(response?.status()).toBe(404);
    await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible();
  });
});

test.describe('Share pages', () => {
  test.describe.configure({ mode: 'serial' });
  let auth: Auth;
  const websiteId = uuid();
  const slug = `oracle-share-${Date.now()}`;

  test.beforeAll(async ({ request }) => {
    auth = await loginViaApi(request);
    const website = await request.post('/api/websites', {
      headers: authHeaders(auth),
      data: { id: websiteId, createdBy: U, name: 'Oracle Shared Website', domain: 'shared.test' },
    });
    expect(website.status()).toBe(200);
    const share = await request.post('/api/share', {
      headers: authHeaders(auth),
      data: {
        entityId: websiteId,
        shareType: 1,
        name: 'Oracle share',
        slug,
        parameters: { overview: true, events: true },
      },
    });
    expect(share.status()).toBe(200);
  });

  test.afterAll(async ({ request }) => {
    await deleteWebsite(request, auth, websiteId);
  });

  test('a share page shows the shared website without logging in', async ({ page }) => {
    const response = await page.goto(`/share/${slug}`);

    expect(response?.status()).toBe(200);
    await expect(page.getByText('Oracle Shared Website').first()).toBeVisible();
    await expect(page).toHaveURL(new RegExp(`/share/${slug}`));
  });

  test('a share sub-page shows the shared section', async ({ page }) => {
    await page.goto(`/share/${slug}/events`);
    await expect(page.getByText('Oracle Shared Website').first()).toBeVisible();
    await expect(page).toHaveURL(new RegExp(`/share/${slug}/events$`));
  });

  test('an unknown share does not show a website', async ({ page }) => {
    await page.goto('/share/oracle-unknown-share');
    await expect(page.getByText('Oracle Shared Website')).toHaveCount(0);
  });
});
