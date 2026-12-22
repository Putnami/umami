import { HttpResponse, type HttpMiddlewareInput, type RequestRewrite } from '@putnami/application';
import { getContentSecurityPolicy } from '@/lib/csp';

/**
 * The headers, redirects and rewrites `next.config.ts` declared, and the runtime
 * middleware the Docker image copied in place (`docker/proxy.ts`), as one HTTP middleware
 * and one rewrite of the Putnami app. The environment is read when the server starts.
 */

const TRACKER_SCRIPT = '/script.js';
const RECORDER_SCRIPT = '/recorder.js';
const COLLECT_PATH = '/api/send';

function env(name: string) {
  return process.env[name] || '';
}

function normalizePath(url: string) {
  return `/${url.replace(/^\/+|\/+$/g, '')}`;
}

function isRelativeUrl(url: string) {
  return Boolean(url && !/^https?:\/\//i.test(url));
}

function apiHeaders(): Record<string, string> {
  return {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': '*',
    'Access-Control-Allow-Methods': 'GET, DELETE, POST, PUT, PATCH, OPTIONS',
    'Access-Control-Max-Age': env('CORS_MAX_AGE') || '86400',
    'Cache-Control': 'no-cache',
  };
}

const trackerHeaders: Record<string, string> = {
  'Access-Control-Allow-Origin': '*',
  'Cache-Control': 'public, max-age=86400, must-revalidate',
};

/** The paths of the alternative tracker script names (`TRACKER_SCRIPT_NAME`). */
function trackerScriptNames() {
  return env('TRACKER_SCRIPT_NAME')
    .split(',')
    .map(name => name.trim())
    .filter(Boolean)
    .map(name => `/${name.replace(/^\/+/, '')}`);
}

/** The prefix `API_URL` serves the API under, when it is a relative path other than /api. */
function apiAlias() {
  const apiUrl = env('API_URL');

  if (!isRelativeUrl(apiUrl)) return '';
  const path = normalizePath(apiUrl);

  return path === '/' || path === '/api' ? '' : path;
}

const redirects: [RegExp, (match: RegExpMatchArray) => string][] = [
  [/^\/teams\/([^/]+)\/dashboard\/edit$/, () => '/dashboard/edit'],
  [/^\/teams\/([^/]+)\/dashboard$/, () => '/dashboard'],
  [/^\/settings$/, () => '/settings/preferences'],
  [/^\/teams\/([^/]+)$/, m => `/teams/${m[1]}/websites`],
  [/^\/teams\/([^/]+)\/settings$/, m => `/teams/${m[1]}/settings/preferences`],
  [/^\/admin$/, () => '/admin/users'],
];

/** next.config `rewrites`, in their order. A rewrite applies when a route serves its target. */
export const rewrites: RequestRewrite = (_req, path) => {
  const collect = env('COLLECT_API_ENDPOINT');
  if (collect && path === normalizePath(collect)) return COLLECT_PATH;

  const alias = apiAlias();
  if (alias && (path === alias || path.startsWith(`${alias}/`))) {
    return `/api${path.slice(alias.length)}`;
  }

  if (trackerScriptNames().includes(path)) return TRACKER_SCRIPT;

  // Legacy report requests outside the published API contract.
  if (path === '/api/reports' || path.startsWith('/api/reports/')) return `/compat${path}`;
  if (/^\/api\/websites\/[^/]+\/reports$/.test(path)) return `/compat${path}`;

  if (path === '/telemetry.js') return '/api/scripts/telemetry';

  const team = path.match(/^\/teams\/[^/]+(\/.*)$/);
  if (team) return team[1];

  return undefined;
};

function isApiPath(path: string) {
  const alias = apiAlias();
  const collect = env('COLLECT_API_ENDPOINT');

  return (
    path === '/api' ||
    path.startsWith('/api/') ||
    (alias !== '' && (path === alias || path.startsWith(`${alias}/`))) ||
    (collect !== '' && path === normalizePath(collect))
  );
}

function isTrackerPath(path: string) {
  return (
    (process.env.NODE_ENV === 'production' &&
      (path === TRACKER_SCRIPT || path === RECORDER_SCRIPT)) ||
    trackerScriptNames().includes(path)
  );
}

/** An external script `TRACKER_SCRIPT_URL` (or the cloud script) serves at /script.js. */
function externalTrackerScript() {
  const url = env('TRACKER_SCRIPT_URL');
  if (url) return url;
  if (process.env.NODE_ENV === 'production' && env('CLOUD_MODE'))
    return 'https://cloud.umami.is/script.js';
  return '';
}

function setHeaders(response: HttpResponse, headers: Record<string, string>) {
  for (const [key, value] of Object.entries(headers)) {
    response.setHeader(key, value);
  }
}

export const httpConfig: HttpMiddlewareInput = async (ctx, next) => {
  const path = new URL(ctx.req.url).pathname;

  for (const [pattern, destination] of redirects) {
    const match = path.match(pattern);
    if (match) {
      return new Response(null, { status: 307, headers: { Location: destination(match) } });
    }
  }

  if (env('DISABLE_LOGIN') && path === '/login') {
    return new Response('Access denied', { status: 403 });
  }

  const api = isApiPath(path);

  // Next.js answered the CORS preflight of a route handler itself.
  if (api && ctx.req.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: apiHeaders() });
  }

  let response: HttpResponse | undefined;
  const external = path === TRACKER_SCRIPT ? externalTrackerScript() : '';

  if (external) {
    const upstream = await fetch(external);
    response = new HttpResponse(await upstream.arrayBuffer(), {
      status: upstream.status,
      headers: { 'Content-Type': upstream.headers.get('Content-Type') || 'application/javascript' },
    });
  } else {
    response = await next();
  }

  if (!response) return response;

  if (api) setHeaders(response, apiHeaders());
  if (isTrackerPath(path)) setHeaders(response, trackerHeaders);
  response.setHeader('X-DNS-Prefetch-Control', 'on');
  response.setHeader('Content-Security-Policy', getContentSecurityPolicy());

  if (env('FORCE_SSL')) {
    response.setHeader('Strict-Transport-Security', 'max-age=63072000; includeSubDomains; preload');
  }

  return response;
};
