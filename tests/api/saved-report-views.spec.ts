import { expect, test } from './fixtures';
import { dateRange } from './helpers/dates';
import { uniqueName } from './helpers/entities';

// The chart, breakdown, times and summary views of saved funnels and goals.
const definitions = [
  {
    type: 'funnel',
    parameters: {
      window: 60,
      steps: [
        { type: 'path', value: '/' },
        { type: 'path', value: '/pricing' },
      ],
    },
    views: ['chart', 'times', 'breakdown'],
  },
  {
    type: 'goal',
    parameters: { type: 'path', value: '/' },
    views: ['chart', 'summary', 'breakdown'],
  },
] as const;

for (const { type, parameters, views } of definitions) {
  test(`saved ${type} views answer for the website and check access`, async ({
    admin,
    viewer,
    api,
    seed,
  }) => {
    const base = `/api/websites/${seed.website.id}/${type}s`;
    const created = await admin.post(base, { name: uniqueName(type), parameters });
    expect(created.status).toBe(200);
    const id = created.body.id;

    try {
      for (const view of views) {
        const params = {
          ...dateRange(seed),
          ...(view === 'breakdown' ? { field: 'browser' } : {}),
        };
        const url = `${base}/${id}/${view}`;
        const response = await admin.get(url, { params });

        expect(response.status, `${view}`).toBe(200);
        expect(response.body).toBeTruthy();
        if (view === 'chart' || view === 'breakdown') {
          expect(Array.isArray(response.body), `${view} is an array`).toBe(true);
        }

        expect((await viewer.get(url, { params })).status, `${view} viewer`).toBe(401);
        expect((await api.get(url, { params })).status, `${view} anonymous`).toBe(401);
        expect((await admin.get(url)).status, `${view} without range`).toBe(400);
        expect(
          (await admin.get(`${base}/00000000-0000-4000-8000-000000000000/${view}`, { params }))
            .status,
          `${view} unknown`,
        ).toBe(404);
      }
    } finally {
      expect((await admin.del(`${base}/${id}`)).status).toBe(200);
    }
  });
}
