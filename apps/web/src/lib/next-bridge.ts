// Temporary, until the Next.js app is gone: forwards to the Next.js app every request that no
// Putnami route answers, so one origin serves the whole app while routes move.
import { HttpResponse, type HttpMiddleware } from '@putnami/application';

const nextApp = process.env['NEXT_BRIDGE_URL'];

export const nextBridge: HttpMiddleware = async (ctx, next) => {
  const answer = await next();
  // no route matched, or only the catch-all not-found page did
  const unmatched =
    answer === undefined || (answer.status === 404 && (ctx.route ?? '').endsWith('*'));

  if (!nextApp || !unmatched) {
    return answer;
  }

  const url = new URL(ctx.req.url);
  const forwarded = await fetch(new URL(url.pathname + url.search, nextApp), {
    method: ctx.req.method,
    headers: ctx.req.headers,
    body: ['GET', 'HEAD'].includes(ctx.req.method) ? undefined : await ctx.req.arrayBuffer(),
    redirect: 'manual',
  });

  return HttpResponse.from(forwarded);
};
