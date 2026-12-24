import { type HttpMiddleware, HttpResponse, type RequestRewrite } from '@putnami/application';
import { getContentSecurityPolicy } from '@/lib/csp';

/**
 * The headers, redirects and rewrites `next.config.ts` declared, ported to the
 * Putnami HTTP server. Values are read from the environment when the server
 * starts, where Next.js read them at build time.
 */

const TRACKER_SCRIPT = '/script.js';
const RECORDER_SCRIPT = '/recorder.js';

function env(name: string) {
  return process.env[name] || '';
}

function isRelativeUrl(url: string) {
  return Boolean(url && !/^https?:\/\//i.test(url));
}

function normalizePath(url: string) {
  return `/${url.replace(/^\/+|\/+$/g, '')}`;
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

function trackerScriptNames() {
  return env('TRACKER_SCRIPT_NAME')
    .split(',')
    .map(name => name.trim())
    .filter(Boolean)
    .map(name => `/${name.replace(/^\/+/, '')}`);
}

function relativeApiPrefix() {
  const apiUrl = env('API_URL');

  if (!isRelativeUrl(apiUrl)) return undefined;

  const prefix = normalizePath(apiUrl);

  return prefix !== '/' && prefix !== '/api' ? prefix : undefined;
}

/** The `headers()` of next.config, set on every answer. */
function headersFor(path: string): Record<string, string> {
  const headers: Record<string, string> = {
    'X-DNS-Prefetch-Control': 'on',
    'Content-Security-Policy': getContentSecurityPolicy(),
  };

  if (env('FORCE_SSL')) {
    headers['Strict-Transport-Security'] = 'max-age=63072000; includeSubDomains; preload';
  }

  const collect = env('COLLECT_API_ENDPOINT');
  const apiPrefix = relativeApiPrefix();

  if (
    path === '/api' ||
    path.startsWith('/api/') ||
    (collect && path === collect) ||
    (apiPrefix && (path === apiPrefix || path.startsWith(`${apiPrefix}/`)))
  ) {
    Object.assign(headers, apiHeaders());
  }

  if (
    (process.env.NODE_ENV === 'production' &&
      (path === TRACKER_SCRIPT || path === RECORDER_SCRIPT)) ||
    trackerScriptNames().includes(path)
  ) {
    Object.assign(headers, trackerHeaders);
  }

  return headers;
}

/** The `redirects()` of next.config, all temporary (307). */
function redirectFor(path: string): string | undefined {
  let match = path.match(/^\/teams\/([^/]+)\/dashboard\/edit$/);
  if (match) return '/dashboard/edit';
  match = path.match(/^\/teams\/([^/]+)\/dashboard$/);
  if (match) return '/dashboard';
  if (path === '/settings') return '/settings/preferences';
  match = path.match(/^\/teams\/([^/]+)$/);
  if (match) return `/teams/${match[1]}/websites`;
  match = path.match(/^\/teams\/([^/]+)\/settings$/);
  if (match) return `/teams/${match[1]}/settings/preferences`;
  if (path === '/admin') return '/admin/users';
  return undefined;
}

export const nextConfigMiddleware: HttpMiddleware = async (ctx, next) => {
  const url = new URL(ctx.req.url);
  const path = url.pathname;
  const destination = redirectFor(path);

  let answer: HttpResponse | undefined;
  const external = externalRewrite(path);

  if (external) {
    const forwarded = await fetch(external);
    answer = HttpResponse.from(
      new Response(await forwarded.arrayBuffer(), {
        status: forwarded.status,
        headers: { 'Content-Type': forwarded.headers.get('content-type') ?? 'text/javascript' },
      }),
    );
  } else if (destination) {
    answer = new HttpResponse(undefined, {
      status: 307,
      headers: { Location: `${destination}${url.search}` },
    });
  } else {
    answer = await next();
  }

  if (!answer) return answer;

  for (const [name, value] of Object.entries(headersFor(path))) {
    answer.setHeader(name, value);
  }

  return answer;
};

/** The `rewrites()` of next.config. */
export const nextConfigRewrite: RequestRewrite = (_req, path) => {
  if (redirectFor(path)) return undefined;

  if (env('TRACKER_SCRIPT_URL') && path === TRACKER_SCRIPT) return undefined;

  const collect = env('COLLECT_API_ENDPOINT');
  if (collect && path === collect) return '/api/send';

  const apiPrefix = relativeApiPrefix();
  if (apiPrefix && path.startsWith(`${apiPrefix}/`)) {
    return `/api/${path.slice(apiPrefix.length + 1)}`;
  }

  if (trackerScriptNames().includes(path)) return TRACKER_SCRIPT;

  // Preserve legacy report requests outside the published API contract.
  if (path === '/api/reports' || path.startsWith('/api/reports/')) return `/compat${path}`;
  if (/^\/api\/websites\/[^/]+\/reports$/.test(path)) return `/compat${path}`;

  if (path === '/telemetry.js') return '/api/scripts/telemetry';

  const team = path.match(/^\/teams\/[^/]+(\/.*)$/);
  if (team) return team[1];

  return undefined;
};

/** Paths the server forwards to another origin, as rewrites of next.config did. */
export function externalRewrite(path: string): string | undefined {
  if (path === TRACKER_SCRIPT && env('TRACKER_SCRIPT_URL')) return env('TRACKER_SCRIPT_URL');
  if (path === TRACKER_SCRIPT && process.env.NODE_ENV === 'production' && env('CLOUD_MODE')) {
    return 'https://cloud.umami.is/script.js';
  }
  return undefined;
}
