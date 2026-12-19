import { type HttpMiddleware, HttpResponse } from '@putnami/application';
import { getContentSecurityPolicy } from '@/lib/csp';

/**
 * The `headers`, `redirects` and `rewrites` of the former next.config.ts, as one HTTP
 * middleware. Next.js applied them before routing; so does this middleware.
 */

const TRACKER_SCRIPT = '/script.js';
const RECORDER_SCRIPT = '/recorder.js';

const isProd = process.env.NODE_ENV === 'production';
const corsMaxAge = process.env.CORS_MAX_AGE || '';
const forceSSL = process.env.FORCE_SSL || '';
const collectApiEndpoint = process.env.COLLECT_API_ENDPOINT || '';
const trackerScriptName = process.env.TRACKER_SCRIPT_NAME || '';
const apiUrl = process.env.API_URL || '';
const trackerScriptURL = process.env.TRACKER_SCRIPT_URL || '';
const cloudMode = process.env.CLOUD_MODE || '';
const loginDisabled = process.env.DISABLE_LOGIN || '';

function normalizePath(url: string) {
  return `/${url.replace(/^\/+|\/+$/g, '')}`;
}

const defaultHeaders: Record<string, string> = {
  'X-DNS-Prefetch-Control': 'on',
  'Content-Security-Policy': getContentSecurityPolicy(),
};

if (forceSSL) {
  defaultHeaders['Strict-Transport-Security'] = 'max-age=63072000; includeSubDomains; preload';
}

const trackerHeaders: Record<string, string> = {
  'Access-Control-Allow-Origin': '*',
  'Cache-Control': 'public, max-age=86400, must-revalidate',
};

const apiHeaders: Record<string, string> = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': '*',
  'Access-Control-Allow-Methods': 'GET, DELETE, POST, PUT, PATCH, OPTIONS',
  'Access-Control-Max-Age': corsMaxAge || '86400',
  'Cache-Control': 'no-cache',
};

const trackerScriptNames = trackerScriptName
  ? trackerScriptName.split(',').map(name => `/${name.trim().replace(/^\/+/, '')}`)
  : [];

const apiAlias = (() => {
  if (!apiUrl || /^https?:\/\//i.test(apiUrl)) return '';
  const normalized = normalizePath(apiUrl);
  return normalized === '/' || normalized === '/api' ? '' : normalized;
})();

const redirects: [RegExp, (m: RegExpMatchArray) => string][] = [
  [/^\/teams\/[^/]+\/dashboard\/edit$/, () => '/dashboard/edit'],
  [/^\/teams\/[^/]+\/dashboard$/, () => '/dashboard'],
  [/^\/settings$/, () => '/settings/preferences'],
  [/^\/teams\/([^/]+)$/, m => `/teams/${m[1]}/websites`],
  [/^\/teams\/([^/]+)\/settings$/, m => `/teams/${m[1]}/settings/preferences`],
  [/^\/admin$/, () => '/admin/users'],
];

/**
 * The `rewrites` of the former next.config.ts, for `http().rewrite()`: the path to route the
 * request at, or `undefined` to keep it.
 */
export function rewritePath(_req: Request, path: string): string | undefined {
  if (collectApiEndpoint && path === collectApiEndpoint) return '/api/send';
  if (apiAlias && (path === apiAlias || path.startsWith(`${apiAlias}/`))) {
    return `/api${path.slice(apiAlias.length)}`;
  }
  if (trackerScriptNames.includes(path)) return TRACKER_SCRIPT;
  if (path === '/telemetry.js') return '/api/scripts/telemetry';
  return undefined;
}

function headersFor(path: string): Record<string, string> {
  const headers: Record<string, string> = {};
  const isApi =
    path.startsWith('/api/') ||
    (collectApiEndpoint && path === collectApiEndpoint) ||
    (apiAlias && path.startsWith(`${apiAlias}/`));
  if (isApi) Object.assign(headers, apiHeaders);
  Object.assign(headers, defaultHeaders);
  if (
    (isProd && (path === TRACKER_SCRIPT || path === RECORDER_SCRIPT)) ||
    trackerScriptNames.includes(path)
  ) {
    Object.assign(headers, trackerHeaders);
  }
  return headers;
}

export function redirectFor(path: string): string | undefined {
  for (const [pattern, to] of redirects) {
    const match = path.match(pattern);
    if (match) return to(match);
  }
  return undefined;
}

export const nextConfigMiddleware: HttpMiddleware = async (ctx, next) => {
  const url = new URL(ctx.req.url);
  const path = url.pathname;
  const extra = headersFor(path);

  const location = redirectFor(path);
  if (location) {
    return new HttpResponse(null, {
      status: 307,
      headers: { ...extra, Location: `${location}${url.search}` },
    });
  }

  // The Docker image's Next.js middleware (docker/proxy.ts) refused the login page when login
  // is disabled; one runtime now serves every deployment, so this applies everywhere.
  if (loginDisabled && path === '/login') {
    return new HttpResponse('Access denied', { status: 403, headers: extra });
  }

  // Rewrites to an external tracker script (TRACKER_SCRIPT_URL, or the cloud script in cloud
  // mode), which Next.js proxied.
  const externalScript =
    path === TRACKER_SCRIPT
      ? trackerScriptURL || (isProd && cloudMode ? 'https://cloud.umami.is/script.js' : '')
      : '';
  if (externalScript) {
    const upstream = await fetch(externalScript);
    const headers: Record<string, string> = { ...extra, ...trackerHeaders };
    const type = upstream.headers.get('content-type');
    if (type) headers['Content-Type'] = type;
    return new HttpResponse(await upstream.arrayBuffer(), { status: upstream.status, headers });
  }

  // Next.js answered a CORS preflight on any API path with 204 and the API headers.
  if (ctx.req.method === 'OPTIONS' && extra['Access-Control-Allow-Methods']) {
    return new HttpResponse(null, { status: 204, headers: extra });
  }

  const response = await next();
  if (response instanceof HttpResponse) {
    const present = new Set(response.getHeaderEntries().map(([key]) => key.toLowerCase()));
    for (const [key, value] of Object.entries(extra)) {
      if (!present.has(key.toLowerCase())) response.setHeader(key, value);
    }
    // The framework's default page CSP is replaced by the app's own, as Next.js sent it.
    response.setHeader('Content-Security-Policy', extra['Content-Security-Policy']);
  }
  return response;
};
