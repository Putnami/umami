import type { HttpMiddlewareInput } from '@putnami/application';
import { verifyAccess, version } from 'flags';
import { getProviderData } from '@/lib/flags';

/**
 * Flags discovery endpoint for the Vercel Flags Explorer, at /.well-known/vercel/flags, which
 * the API routers skip (a hidden directory). Requires FLAGS_SECRET; requests without a valid
 * Authorization header are rejected with a 401. Was `createFlagsDiscoveryEndpoint` of flags/next.
 */
export const flagsDiscovery: HttpMiddlewareInput = async (ctx, next) => {
  if (ctx.req.method !== 'GET' || new URL(ctx.req.url).pathname !== '/.well-known/vercel/flags') {
    return next();
  }

  if (!(await verifyAccess(ctx.req.headers.get('Authorization'), process.env.FLAGS_SECRET))) {
    return Response.json(null, { status: 401 });
  }

  return new Response(JSON.stringify(getProviderData()), {
    headers: {
      'x-flags-sdk-version': version,
      'content-type': 'application/json',
      'cache-control': 'no-store',
    },
  });
};
