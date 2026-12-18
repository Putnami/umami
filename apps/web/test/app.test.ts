import { afterAll, beforeAll, describe, expect, it } from 'bun:test';
import { createTestApp, type TestApp } from '@putnami/application/testing';
import { app } from '../src/main';

describe('web', () => {
  let testApp: TestApp;

  // Without the Putnami CLI, the first run generates the pages: leave it room.
  beforeAll(async () => {
    testApp = await createTestApp({ app });
  }, 120_000);

  afterAll(async () => {
    await testApp.stop();
  });

  it('serves the heartbeat with the API headers', async () => {
    const res = await testApp.fetch('/api/heartbeat');

    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
    expect(res.headers.get('access-control-allow-origin')).toBe('*');
  });

  it('keeps the redirects of the former next.config', async () => {
    const res = await testApp.fetch('/settings?x=1', { redirect: 'manual' });

    expect(res.status).toBe(307);
    expect(res.headers.get('location')).toEndWith('/settings/preferences?x=1');
  });
});
