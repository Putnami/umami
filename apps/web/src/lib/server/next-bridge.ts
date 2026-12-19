import type { HttpMiddleware } from '@putnami/application';
import { HttpResponse } from '@putnami/application';

/**
 * Temporary bridge while the migration is in progress: a request that no Putnami route serves
 * is forwarded to the Next.js app, which still serves the pages not yet moved. Set
 * NEXT_BRIDGE_URL to the Next.js app's origin to turn it on. Delete this file when the
 * Next.js app is gone.
 */
const bridge = process.env.NEXT_BRIDGE_URL;

export const nextBridgeMiddleware: HttpMiddleware = async (ctx, next) => {
  const response = await next();
  if (!bridge) return response;
  const status = (response as any)?.status ?? (response as any)?.statusCode;
  if (response && status !== 404) return response;
  const url = new URL(ctx.req.url);
  if (url.pathname.startsWith('/api/')) return response;

  const target = new URL(url.pathname + url.search, bridge);
  const headers = new Headers(ctx.req.headers);
  headers.set('host', url.host);
  const proxied = await fetch(target, {
    method: ctx.req.method,
    headers,
    body: ['GET', 'HEAD'].includes(ctx.req.method) ? undefined : await ctx.req.arrayBuffer(),
    redirect: 'manual',
  });
  const out = new Headers(proxied.headers);
  out.delete('content-encoding');
  out.delete('content-length');
  out.delete('transfer-encoding');
  return new HttpResponse(await proxied.arrayBuffer(), { status: proxied.status, headers: Object.fromEntries(out) });
};
