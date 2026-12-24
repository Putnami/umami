import { expect, test } from './fixtures';
import { dateRange } from './helpers/dates';
import { uniqueName } from './helpers/entities';

/**
 * Saved goal and funnel endpoints that no other spec calls: chart, breakdown,
 * summary and times. Pins status, auth and response shape.
 */

const funnelParameters = {
  window: 60,
  steps: [
    { type: 'path', value: '/' },
    { type: 'path', value: '/pricing' },
  ],
};

const goalParameters = { type: 'path', value: '/' };

test.describe('Saved goals', () => {
  let goalId: string;

  test.beforeAll(async ({ admin, seed }) => {
    const created = await admin.post(`/api/websites/${seed.website.id}/goals`, {
      name: uniqueName('goal'),
      parameters: goalParameters,
    });
    expect(created.status).toBe(200);
    goalId = created.body.id;
  });

  test.afterAll(async ({ admin, seed }) => {
    await admin.del(`/api/websites/${seed.website.id}/goals/${goalId}`);
  });

  test('GET /api/websites/{websiteId}/goals/{goalId}/summary returns completions', async ({
    admin,
    viewer,
    share,
    seed,
  }) => {
    const url = `/api/websites/${seed.website.id}/goals/${goalId}/summary`;
    const response = await admin.get(url, { params: dateRange(seed) });

    expect(response.status).toBe(200);
    expect(typeof response.body.completions).toBe('number');
    expect(response.body.completions).toBeGreaterThan(0);
    expect('median' in response.body).toBe(true);
    expect((await viewer.get(url, { params: dateRange(seed) })).status).toBe(401);
    expect((await (await share()).get(url, { params: dateRange(seed) })).status).toBe(200);
    expect((await admin.get(url)).status).toBe(400);
  });

  test('GET /api/websites/{websiteId}/goals/{goalId}/chart returns a series', async ({
    admin,
    viewer,
    seed,
  }) => {
    const url = `/api/websites/${seed.website.id}/goals/${goalId}/chart`;
    const params = dateRange(seed, { unit: 'day', timezone: 'UTC' });
    const response = await admin.get(url, { params });

    expect(response.status).toBe(200);
    expect(response.body).toBeTruthy();
    expect(JSON.stringify(response.body).length).toBeGreaterThan(2);
    expect((await viewer.get(url, { params })).status).toBe(401);
    expect((await admin.get(url)).status).toBe(400);
  });

  test('GET /api/websites/{websiteId}/goals/{goalId}/breakdown groups by a field', async ({
    admin,
    viewer,
    seed,
  }) => {
    const url = `/api/websites/${seed.website.id}/goals/${goalId}/breakdown`;
    const params = dateRange(seed, { field: 'browser' });
    const response = await admin.get(url, { params });

    expect(response.status).toBe(200);
    expect(response.body).toBeTruthy();
    expect((await viewer.get(url, { params })).status).toBe(401);
    expect((await admin.get(url, { params: dateRange(seed, { field: 'nope' }) })).status).toBe(
      400,
    );
  });

  test('saved goal endpoints answer 404 for an unknown goal', async ({ admin, seed }) => {
    const url = `/api/websites/${seed.website.id}/goals/00000000-0000-4000-8000-000000000000/summary`;
    expect((await admin.get(url, { params: dateRange(seed) })).status).toBe(404);
  });
});

test.describe('Saved funnels', () => {
  let funnelId: string;

  test.beforeAll(async ({ admin, seed }) => {
    const created = await admin.post(`/api/websites/${seed.website.id}/funnels`, {
      name: uniqueName('funnel'),
      parameters: funnelParameters,
    });
    expect(created.status).toBe(200);
    funnelId = created.body.id;
  });

  test.afterAll(async ({ admin, seed }) => {
    await admin.del(`/api/websites/${seed.website.id}/funnels/${funnelId}`);
  });

  for (const [path, extra] of [
    ['chart', { unit: 'day', timezone: 'UTC' }],
    ['times', {}],
    ['breakdown', { field: 'country' }],
  ] as const) {
    test(`GET /api/websites/{websiteId}/funnels/{funnelId}/${path} answers`, async ({
      admin,
      viewer,
      share,
      seed,
    }) => {
      const url = `/api/websites/${seed.website.id}/funnels/${funnelId}/${path}`;
      const params = dateRange(seed, extra);
      const response = await admin.get(url, { params });

      expect(response.status).toBe(200);
      expect(response.headers['content-type']).toContain('application/json');
      expect(response.body).toBeTruthy();
      expect((await viewer.get(url, { params })).status).toBe(401);
      expect((await (await share()).get(url, { params })).status).toBe(200);
      expect((await admin.get(url)).status).toBe(400);
    });
  }
});
