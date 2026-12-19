import { HttpResponse } from '@putnami/application';

/**
 * Putnami gap: @putnami/application 0.7.1 (the latest published release) serializes a returned
 * Fetch `Response` as JSON (`{}`) instead of sending it; the canary release sends it as is.
 * The route handlers kept from Next.js return Fetch responses, so each endpoint wraps its handler
 * with this adapter. Remove it once the published release sends a `Response` as is.
 */
export function toHttpResponse(response: Response): HttpResponse {
  const headers: [string, string][] = [];
  response.headers.forEach((value, key) => {
    if (key !== 'set-cookie') headers.push([key, value]);
  });
  for (const cookie of response.headers.getSetCookie?.() ?? [])
    headers.push(['set-cookie', cookie]);
  return new HttpResponse(response.body ?? undefined, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export function fetchHandler<C>(handler: (ctx: C) => Response | Promise<Response>) {
  return async (ctx: C) => {
    const response = await handler(ctx);
    return response instanceof Response ? toHttpResponse(response) : response;
  };
}
