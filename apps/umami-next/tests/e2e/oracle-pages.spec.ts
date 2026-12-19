import { expect, test } from '@playwright/test';
import { uuid } from '../../src/lib/crypto';
import { authHeaders, deleteTeam, loginPage, loginViaApi } from './helpers';

/**
 * Pages as a user sees them in the browser: navigation that the client router performs,
 * the website dashboard and the public share page.
 */

test.describe('Oracle: pages in the browser', () => {
  test('an anonymous visit to / ends on the login page', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveURL(/\/login$/);
    await expect(page.getByTestId('button-submit')).toBeVisible();
  });

  test('a logged-in visit to / ends on the websites list', async ({ page, request }) => {
    await loginPage(page, request);
    await page.goto('/');
    await expect(page).toHaveURL(/\/websites$/);
  });

  test('/settings ends on the preferences page', async ({ page, request }) => {
    await loginPage(page, request);
    await page.goto('/settings');
    await expect(page).toHaveURL(/\/settings\/preferences$/);
    await expect(page.getByText(/Date range/i).first()).toBeVisible();
  });

  test('a website dashboard shows its metrics and its pageviews', async ({ page, request }) => {
    const auth = await loginPage(page, request);
    const websiteId = uuid();
    const name = `Oracle dashboard ${websiteId.slice(0, 6)}`;
    await request.post('/api/websites', {
      headers: authHeaders(auth),
      data: { id: websiteId, name, domain: 'oracle-dashboard.test' },
    });
    await request.post('/api/send', {
      headers: {
        'Content-Type': 'application/json',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36',
      },
      data: {
        type: 'event',
        payload: {
          website: websiteId,
          hostname: 'oracle-dashboard.test',
          url: '/oracle-dashboard-page',
          language: 'en-US',
          screen: '1920x1080',
        },
      },
    });

    await page.goto(`/websites/${websiteId}`);
    await expect(page.getByText(name).first()).toBeVisible();
    await expect(page.getByText(/Visitors/i).first()).toBeVisible();
    await expect(page.getByText('/oracle-dashboard-page').first()).toBeVisible();

    await request.delete(`/api/websites/${websiteId}`, { headers: authHeaders(auth) });
  });

  test('a team URL shows the team websites through the team rewrite', async ({ page, request }) => {
    const auth = await loginPage(page, request);
    const teamName = `oracle-team-${uuid().slice(0, 6)}`;
    const created = await request.post('/api/teams', {
      headers: authHeaders(auth),
      data: { name: teamName },
    });
    expect(created.status()).toBe(200);
    const [team] = await created.json();
    const teamId = team.id;
    const websiteName = `Oracle team site ${teamId.slice(0, 6)}`;
    await request.post('/api/websites', {
      headers: authHeaders(auth),
      data: { id: uuid(), name: websiteName, domain: 'oracle-team.test', teamId },
    });

    await page.goto(`/teams/${teamId}`);
    await expect(page).toHaveURL(new RegExp(`/teams/${teamId}/websites$`));
    await expect(page.getByText(websiteName)).toBeVisible();

    await deleteTeam(request, auth, teamId);
  });

  test('a public share page shows the shared website without login', async ({
    page,
    request,
  }) => {
    const auth = await loginViaApi(request);
    const websiteId = uuid();
    const name = `Oracle share ${websiteId.slice(0, 6)}`;
    await request.post('/api/websites', {
      headers: authHeaders(auth),
      data: { id: websiteId, name, domain: 'oracle-share.test' },
    });
    const slug = `oracle${websiteId.replace(/-/g, '').slice(0, 10)}`;
    const share = await request.post('/api/share', {
      headers: authHeaders(auth),
      data: { entityId: websiteId, shareType: 1, name, slug, parameters: { overview: true } },
    });
    expect(share.status()).toBe(200);

    await page.goto(`/share/${slug}`);
    await expect(page.getByText(name).first()).toBeVisible();
    await expect(page.getByText(/Visitors/i).first()).toBeVisible();

    await page.goto('/share/no-such-share-slug');
    await expect(page.getByText(name)).toHaveCount(0);

    await request.delete(`/api/websites/${websiteId}`, { headers: authHeaders(auth) });
  });
});
