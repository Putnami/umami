import type { HttpMiddleware, HttpRequestContext } from '@putnami/application';
import { HttpResponse } from '@putnami/application';
import { getContentSecurityPolicy } from '@/lib/csp';

// The headers, redirects and rewrites the Next.js app declared in next.config.ts,
// read from the environment once, when the server starts.

const TRACKER_SCRIPT = '/script.js';
const RECORDER_SCRIPT = '/recorder.js';

type HeaderRule = { match: (path: string) => boolean; headers: [string, string][] };

function isRelativeUrl(url: string) {
  return Boolean(url && !/^https?:\/\//i.test(url));
}

function normalizePath(url: string) {
  return `/${url.replace(/^\/+|\/+$/g, '')}`;
}

function under(prefix: string) {
  return (path: string) => path === prefix || path.startsWith(`${prefix}/`);
}

function exactly(source: string) {
  return (path: string) => path === source;
}

function buildRules() {
  const env = process.env;
  const isProd = env['NODE_ENV'] === 'production';
  const corsMaxAge = env['CORS_MAX_AGE'] || '';
  const collectApiEndpoint = env['COLLECT_API_ENDPOINT'] || '';
  const apiUrl = env['API_URL'] || '';
  const trackerScriptName = env['TRACKER_SCRIPT_NAME'] || '';

  const defaultHeaders: [string, string][] = [
    ['X-DNS-Prefetch-Control', 'on'],
    ['Content-Security-Policy', getContentSecurityPolicy()],
  ];

  if (env['FORCE_SSL']) {
    defaultHeaders.push([
      'Strict-Transport-Security',
      'max-age=63072000; includeSubDomains; preload',
    ]);
  }

  const trackerHeaders: [string, string][] = [
    ['Access-Control-Allow-Origin', '*'],
    ['Cache-Control', 'public, max-age=86400, must-revalidate'],
  ];

  const apiHeaders: [string, string][] = [
    ['Access-Control-Allow-Origin', '*'],
    ['Access-Control-Allow-Headers', '*'],
    ['Access-Control-Allow-Methods', 'GET, DELETE, POST, PUT, PATCH, OPTIONS'],
    ['Access-Control-Max-Age', corsMaxAge || '86400'],
    ['Cache-Control', 'no-cache'],
  ];

  // Next.js applied every matching rule in order, a later one overriding an earlier one.
  const headers: HeaderRule[] = [
    { match: under('/api'), headers: apiHeaders },
    { match: () => true, headers: defaultHeaders },
  ];

  // Each rewrite maps a request path to the path that serves it, or undefined.
  const rewrites: ((path: string) => string | undefined)[] = [];

  if (isProd) {
    headers.push({ match: exactly(TRACKER_SCRIPT), headers: trackerHeaders });
    headers.push({ match: exactly(RECORDER_SCRIPT), headers: trackerHeaders });
  }

  if (collectApiEndpoint) {
    headers.push({ match: exactly(collectApiEndpoint), headers: apiHeaders });
    rewrites.push(path => (path === collectApiEndpoint ? '/api/send' : undefined));
  }

  if (isRelativeUrl(apiUrl)) {
    const prefix = normalizePath(apiUrl);

    if (prefix !== '/' && prefix !== '/api') {
      headers.push({ match: under(prefix), headers: apiHeaders });
      rewrites.push(path => (under(prefix)(path) ? `/api${path.slice(prefix.length)}` : undefined));
    }
  }

  if (trackerScriptName) {
    for (const name of trackerScriptName.split(',').map(n => n.trim())) {
      const source = `/${name.replace(/^\/+/, '')}`;

      rewrites.push(path => (path === source ? TRACKER_SCRIPT : undefined));
      headers.push({ match: exactly(source), headers: trackerHeaders });
    }
  }

  // Legacy report requests outside the published API contract.
  rewrites.push(path =>
    path.startsWith('/api/reports') && under('/api/reports')(path) ? `/compat${path}` : undefined,
  );
  rewrites.push(path =>
    /^\/api\/websites\/[^/]+\/reports$/.test(path) ? `/compat${path}` : undefined,
  );
  rewrites.push(path => (path === '/telemetry.js' ? '/api/scripts/telemetry' : undefined));
  rewrites.push(path => {
    const match = /^\/teams\/[^/]+(\/.*)?$/.exec(path);
    return match ? match[1] || '/' : undefined;
  });

  return { headers, rewrites, trackerHeaders };
}

const REDIRECTS: [RegExp, (m: RegExpExecArray) => string][] = [
  [/^\/teams\/[^/]+\/dashboard\/edit$/, () => '/dashboard/edit'],
  [/^\/teams\/[^/]+\/dashboard$/, () => '/dashboard'],
  [/^\/settings$/, () => '/settings/preferences'],
  [/^\/teams\/([^/]+)$/, m => `/teams/${m[1]}/websites`],
  [/^\/teams\/([^/]+)\/settings$/, m => `/teams/${m[1]}/settings/preferences`],
  [/^\/admin$/, () => '/admin/users'],
];

let rules: ReturnType<typeof buildRules> | undefined;
const getRules = () => (rules ??= buildRules());

function pathOf(ctx: HttpRequestContext) {
  return new URL(ctx.req.url).pathname;
}

/**
 * The redirects of next.config.ts: temporary (307), the query kept. With the runtime
 * rules of the Docker image's Next.js middleware (docker/proxy.ts): TRACKER_SCRIPT_URL
 * serves the tracker from another URL, and DISABLE_LOGIN refuses the login page.
 */
export const nextRedirects: HttpMiddleware = async (ctx, next) => {
  const path = pathOf(ctx);
  const scriptUrl = process.env['TRACKER_SCRIPT_URL'];

  if (scriptUrl && path === TRACKER_SCRIPT) {
    const upstream = await fetch(scriptUrl);
    const answer = HttpResponse.from(upstream);

    for (const [name, value] of getRules().trackerHeaders) {
      answer.setHeader(name, value);
    }

    return answer;
  }

  if (process.env['DISABLE_LOGIN'] && path === '/login') {
    return new HttpResponse('Access denied', { status: 403 });
  }

  for (const [pattern, target] of REDIRECTS) {
    const match = pattern.exec(path);

    if (match) {
      return HttpResponse.redirect(target(match) + new URL(ctx.req.url).search, 307);
    }
  }

  return next();
};

/** The headers of next.config.ts, set on every answer, the server's own included. */
export const nextHeaders: HttpMiddleware = async (ctx, next) => {
  const path = pathOf(ctx);
  const answer = await next();

  if (!answer) {
    return answer;
  }

  for (const rule of getRules().headers) {
    if (rule.match(path)) {
      for (const [name, value] of rule.headers) {
        answer.setHeader(name, value);
      }
    }
  }

  return answer;
};

/** The rewrites of next.config.ts, for http().rewrite(). */
export function nextRewrite(_req: Request, path: string): string | undefined {
  for (const rewrite of getRules().rewrites) {
    const target = rewrite(path);

    if (target !== undefined) {
      return target;
    }
  }

  return undefined;
}
