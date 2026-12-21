/**
 * The headers, redirects and rewrites of the Next.js app's next.config.ts, as http() middleware
 * and rewrites. Values are read from the environment at start, as next.config.ts read them at
 * build time.
 */
import { HttpResponse, type HttpMiddleware, type RequestRewrite } from '@putnami/application';
import { getContentSecurityPolicy } from '@/lib/csp';

const TRACKER_SCRIPT = '/script.js';
const RECORDER_SCRIPT = '/recorder.js';

const env = (name: string) => process.env[name] || '';

function isRelativeUrl(url: string) {
  return Boolean(url && !/^https?:\/\//i.test(url));
}

function normalizePath(url: string) {
  return `/${url.replace(/^\/+|\/+$/g, '')}`;
}

type Headers = [string, string][];

function apiHeaders(): Headers {
  return [
    ['Access-Control-Allow-Origin', '*'],
    ['Access-Control-Allow-Headers', '*'],
    ['Access-Control-Allow-Methods', 'GET, DELETE, POST, PUT, PATCH, OPTIONS'],
    ['Access-Control-Max-Age', env('CORS_MAX_AGE') || '86400'],
    ['Cache-Control', 'no-cache'],
  ];
}

const trackerHeaders: Headers = [
  ['Access-Control-Allow-Origin', '*'],
  ['Cache-Control', 'public, max-age=86400, must-revalidate'],
];

function trackerScriptNames() {
  return env('TRACKER_SCRIPT_NAME')
    .split(',')
    .map(name => name.trim())
    .filter(Boolean)
    .map(name => `/${name.replace(/^\/+/, '')}`);
}

/** A path pattern of next.config.ts (`/api/:path*`) as a test on the path. */
function matcher(source: string) {
  const pattern = source
    .replace(/[.+?^${}()|[\]\\]/g, '\\$&')
    .replace(/\/:[a-zA-Z]+\*/g, '(?:/.*)?')
    .replace(/:[a-zA-Z]+/g, '[^/]+');
  const regex = new RegExp(`^${pattern}$`);
  return (path: string) => regex.test(path);
}

/** Header rules, in the order of next.config.ts: a later rule wins on the same header. */
function headerRules() {
  const rules: { test: (path: string) => boolean; headers: Headers }[] = [];
  const defaultHeaders: Headers = [
    ['X-DNS-Prefetch-Control', 'on'],
    ['Content-Security-Policy', getContentSecurityPolicy()],
  ];

  if (env('FORCE_SSL')) {
    defaultHeaders.push([
      'Strict-Transport-Security',
      'max-age=63072000; includeSubDomains; preload',
    ]);
  }

  rules.push({ test: matcher('/api/:path*'), headers: apiHeaders() });
  rules.push({ test: () => true, headers: defaultHeaders });

  if (process.env.NODE_ENV === 'production') {
    rules.push({ test: path => path === TRACKER_SCRIPT, headers: trackerHeaders });
    rules.push({ test: path => path === RECORDER_SCRIPT, headers: trackerHeaders });
  }

  const collectApiEndpoint = env('COLLECT_API_ENDPOINT');

  if (collectApiEndpoint) {
    rules.push({ test: path => path === collectApiEndpoint, headers: apiHeaders() });
  }

  const apiUrl = env('API_URL');

  if (isRelativeUrl(apiUrl)) {
    const normalized = normalizePath(apiUrl);

    if (normalized !== '/' && normalized !== '/api') {
      rules.push({ test: matcher(`${normalized}/:path*`), headers: apiHeaders() });
    }
  }

  for (const name of trackerScriptNames()) {
    rules.push({ test: path => path === name, headers: trackerHeaders });
  }

  return rules;
}

/** `headers()` of next.config.ts: set on every answer, the framework's included. */
export function nextHeaders(): HttpMiddleware {
  const rules = headerRules();

  return async (ctx, next) => {
    const answer = await next();

    if (!answer) {
      return answer;
    }

    const path = new URL(ctx.req.url).pathname;

    for (const rule of rules) {
      if (rule.test(path)) {
        for (const [name, value] of rule.headers) {
          answer.setHeader(name, value);
        }
      }
    }

    return answer;
  };
}

const redirects: [string, (path: string) => string | undefined][] = [
  ['/teams/:id/dashboard/edit', () => '/dashboard/edit'],
  ['/teams/:id/dashboard', () => '/dashboard'],
  ['/settings', () => '/settings/preferences'],
  ['/teams/:id', path => `${path}/websites`],
  ['/teams/:id/settings', path => `${path}/preferences`],
  ['/admin', () => '/admin/users'],
].map(([source, to]) => {
  const test = matcher(source as string);
  return [
    source as string,
    (path: string) => (test(path) ? (to as (p: string) => string)(path) : undefined),
  ];
});

/** `redirects()` of next.config.ts: temporary redirects, the query kept. */
export function nextRedirects(): HttpMiddleware {
  return async (ctx, next) => {
    const url = new URL(ctx.req.url);

    for (const [, to] of redirects) {
      const destination = to(url.pathname);

      if (destination) {
        return HttpResponse.redirect(`${destination}${url.search}`, 307);
      }
    }

    return next();
  };
}

/** `rewrites()` of next.config.ts; external destinations are left to the Next.js app. */
export function nextRewrites(): RequestRewrite[] {
  const rewrites: RequestRewrite[] = [];
  const collectApiEndpoint = env('COLLECT_API_ENDPOINT');

  if (collectApiEndpoint) {
    rewrites.push((_req, path) => (path === collectApiEndpoint ? '/api/send' : undefined));
  }

  const apiUrl = env('API_URL');

  if (isRelativeUrl(apiUrl)) {
    const normalized = normalizePath(apiUrl);

    if (normalized !== '/' && normalized !== '/api') {
      rewrites.push((_req, path) =>
        path.startsWith(`${normalized}/`) ? `/api${path.slice(normalized.length)}` : undefined,
      );
    }
  }

  const names = trackerScriptNames();

  if (names.length) {
    rewrites.push((_req, path) => (names.includes(path) ? TRACKER_SCRIPT : undefined));
  }

  rewrites.push((_req, path) =>
    path.startsWith('/api/reports') && /^\/api\/reports(\/|$)/.test(path)
      ? `/compat${path}`
      : undefined,
  );
  rewrites.push((_req, path) =>
    /^\/api\/websites\/[^/]+\/reports$/.test(path) ? `/compat${path}` : undefined,
  );
  rewrites.push((_req, path) => (path === '/telemetry.js' ? '/api/scripts/telemetry' : undefined));
  // `/teams/:teamId/:path*` → `/:path*` is served by the pages under (main)/teams/[teamId]/,
  // which re-export the pages: a rewrite does not reach the page router.

  return rewrites;
}
