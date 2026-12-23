import { expect, test } from '@playwright/test';
import { uuid } from '../../apps/umami/src/lib/crypto';
import { type Auth, authHeaders, loginViaApi, umamiUser } from './helpers';

// Characterization of public share pages: a visitor without a login opens a website
// share by its slug, sees the shared website, and moves between its sections.

const ENTITY_TYPE_WEBSITE = 1;

test.describe('Oracle: share pages', () => {
  const websiteId = uuid();
  const slug = `oracle-${uuid().slice(0, 8)}`;
  const singleSlug = `oracle-one-${uuid().slice(0, 8)}`;
  let auth: Auth;

  test.beforeAll(async ({ request }) => {
    auth = await loginViaApi(request);

    const website = await request.post('/api/websites', {
      headers: authHeaders(auth),
      data: {
        id: websiteId,
        createdBy: umamiUser.id,
        name: 'Oracle share',
        domain: 'oracle-share.test',
      },
    });
    expect(website.status()).toBe(200);

    for (const [shareSlug, parameters] of [
      [slug, { overview: true, events: true }],
      [singleSlug, { events: true }],
    ] as const) {
      const share = await request.post('/api/share', {
        headers: authHeaders(auth),
        data: {
          entityId: websiteId,
          shareType: ENTITY_TYPE_WEBSITE,
          name: shareSlug,
          slug: shareSlug,
          parameters,
        },
      });
      expect(share.status()).toBe(200);
    }
  });

  test.afterAll(async ({ request }) => {
    await request.delete(`/api/websites/${websiteId}`, { headers: authHeaders(auth) });
  });

  test('a visitor sees the shared website overview', async ({ page }) => {
    const response = await page.goto(`/share/${slug}`);

    expect(response?.status()).toBe(200);
    await expect(page.getByText('Oracle share').first()).toBeVisible();
    await expect(page.getByTestId('button-profile')).toHaveCount(0);
  });

  test('a visitor opens a shared section by path', async ({ page }) => {
    await page.goto(`/share/${slug}/events`);

    await expect(page).toHaveURL(new RegExp(`/share/${slug}/events$`));
    await expect(page.getByText('Oracle share').first()).toBeVisible();
  });

  test('a share with one section redirects to it', async ({ page }) => {
    await page.goto(`/share/${singleSlug}`);

    await expect(page).toHaveURL(new RegExp(`/share/${singleSlug}/events$`));
  });

  test('an unknown share slug shows no website', async ({ page }) => {
    const response = await page.goto('/share/oracle-unknown-slug');

    expect(response?.status()).toBe(200);
    await expect(page.getByText('Oracle share')).toHaveCount(0);
  });
});
