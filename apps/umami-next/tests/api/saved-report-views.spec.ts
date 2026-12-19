import { expect, test } from './fixtures';
import { dateRange } from './helpers/dates';
import { uniqueName } from './helpers/entities';

/**
 * The chart, breakdown, times and summary views of saved funnels and goals: status, body
 * shape and access, for a definition saved on the seeded website.
 */

const funnelParameters = {
  window: 60,
  steps: [
    { type: 'path', value: '/' },
    { type: 'path', value: '/pricing' },
  ],
};
const goalParameters = { type: 'path', value: '/' };

test('saved funnel views return their data and enforce access', async ({
  admin,
  viewer,
  share,
  seed,
}) => {
  const base = `/api/websites/${seed.website.id}/funnels`;
  const created = await admin.post(base, {
    name: uniqueName('funnel'),
    parameters: funnelParameters,
  });
  expect(created.status).toBe(200);
  const id = created.body.id;
  const range = { ...dateRange(seed), timezone: 'UTC', unit: 'day' };

  try {
    const chart = await admin.get(`${base}/${id}/chart`, { params: range });
    expect(chart.status).toBe(200);
    expect(Array.isArray(chart.body)).toBe(true);
    for (const row of chart.body) {
      expect(row).toEqual({
        t: expect.any(String),
        entered: expect.any(Number),
        converted: expect.any(Number),
      });
    }

    const breakdown = await admin.get(`${base}/${id}/breakdown`, {
      params: { ...range, field: 'country' },
    });
    expect(breakdown.status).toBe(200);
    expect(breakdown.body).toBeTruthy();

    const times = await admin.get(`${base}/${id}/times`, { params: range });
    expect(times.status).toBe(200);
    expect(times.body).toBeTruthy();

    expect((await admin.get(`${base}/${id}/chart`)).status).toBe(400);
    expect((await viewer.get(`${base}/${id}/chart`, { params: range })).status).toBe(401);
    expect((await (await share()).get(`${base}/${id}/chart`, { params: range })).status).toBe(200);
    expect(
      (await admin.get(`${base}/00000000-0000-4000-8000-000000000000/chart`, { params: range }))
        .status,
    ).toBe(404);
  } finally {
    expect((await admin.del(`${base}/${id}`)).status).toBe(200);
  }
});

test('saved goal views return their data and enforce access', async ({
  admin,
  viewer,
  share,
  seed,
}) => {
  const base = `/api/websites/${seed.website.id}/goals`;
  const created = await admin.post(base, {
    name: uniqueName('goal'),
    parameters: goalParameters,
  });
  expect(created.status).toBe(200);
  const id = created.body.id;
  const range = { ...dateRange(seed), timezone: 'UTC', unit: 'day' };

  try {
    const summary = await admin.get(`${base}/${id}/summary`, { params: range });
    expect(summary.status).toBe(200);
    expect(summary.body).toBeTruthy();

    const chart = await admin.get(`${base}/${id}/chart`, { params: range });
    expect(chart.status).toBe(200);
    expect(Array.isArray(chart.body)).toBe(true);

    const breakdown = await admin.get(`${base}/${id}/breakdown`, {
      params: { ...range, field: 'country' },
    });
    expect(breakdown.status).toBe(200);
    expect(breakdown.body).toBeTruthy();

    expect((await admin.get(`${base}/${id}/summary`)).status).toBe(400);
    expect((await viewer.get(`${base}/${id}/summary`, { params: range })).status).toBe(401);
    expect((await (await share()).get(`${base}/${id}/summary`, { params: range })).status).toBe(
      200,
    );
    expect(
      (await admin.get(`${base}/00000000-0000-4000-8000-000000000000/summary`, { params: range }))
        .status,
    ).toBe(404);
  } finally {
    expect((await admin.del(`${base}/${id}`)).status).toBe(200);
  }
});
