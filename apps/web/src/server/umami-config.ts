/**
 * The HTTP behavior next.config.ts gave the app: response headers, redirects and
 * rewrites (served here as route aliases).
 */
import type { HttpMiddleware, HttpRequestContext } from '@putnami/application';
import { HttpResponse } from '@putnami/application';
import { getContentSecurityPolicy } from '@/lib/csp';

const env = (name: string) => process.env[name] || '';

export const TRACKER_SCRIPT = '/script.js';
export const RECORDER_SCRIPT = '/recorder.js';

const isProd = process.env.NODE_ENV === 'production';

export const contentSecurityPolicy = getContentSecurityPolicy();

const apiHeaders: Record<string, string> = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': '*',
  'Access-Control-Allow-Methods': 'GET, DELETE, POST, PUT, PATCH, OPTIONS',
  'Access-Control-Max-Age': env('CORS_MAX_AGE') || '86400',
  'Cache-Control': 'no-cache',
};

const trackerHeaders: Record<string, string> = {
  'Access-Control-Allow-Origin': '*',
  'Cache-Control': 'public, max-age=86400, must-revalidate',
};

function isRelativeUrl(url: string) {
  return Boolean(url && !/^https?:\/\//i.test(url));
}

function normalizePath(url: string) {
  return `/${url.replace(/^\/+|\/+$/g, '')}`;
}

/** Alternative tracker script names (TRACKER_SCRIPT_NAME). */
export const trackerScriptNames = env('TRACKER_SCRIPT_NAME')
  .split(',')
  .map(name => name.trim())
  .filter(Boolean)
  .map(name => `/${name.replace(/^\/+/, '')}`);

/** Custom collection endpoint (COLLECT_API_ENDPOINT), served by /api/send. */
export const collectApiEndpoint = env('COLLECT_API_ENDPOINT');

/** Relative API prefix (API_URL) under which /api/* is also served. */
export const apiPrefix = (() => {
  const apiUrl = env('API_URL');
  if (!isRelativeUrl(apiUrl)) return '';
  const normalized = normalizePath(apiUrl);
  return normalized === '/' || normalized === '/api' ? '' : normalized;
})();

function isApiPath(path: string) {
  return (
    path.startsWith('/api/') ||
    path === '/api' ||
    (collectApiEndpoint && path === collectApiEndpoint) ||
    (apiPrefix && path.startsWith(`${apiPrefix}/`))
  );
}

function isTrackerPath(path: string) {
  return (
    (isProd && (path === TRACKER_SCRIPT || path === RECORDER_SCRIPT)) ||
    trackerScriptNames.includes(path)
  );
}

const redirects: Array<[RegExp, (match: RegExpMatchArray) => string]> = [
  [/^\/teams\/([^/]+)\/dashboard\/edit$/, () => '/dashboard/edit'],
  [/^\/teams\/([^/]+)\/dashboard$/, () => '/dashboard'],
  [/^\/settings$/, () => '/settings/preferences'],
  [/^\/teams\/([^/]+)$/, m => `/teams/${m[1]}/websites`],
  [/^\/teams\/([^/]+)\/settings$/, m => `/teams/${m[1]}/settings/preferences`],
  [/^\/admin$/, () => '/admin/users'],
];

function withHeaders(response: HttpResponse | undefined, headers: Record<string, string>) {
  if (!response) return response;
  for (const [name, value] of Object.entries(headers)) response.setHeader(name, value);
  return response;
}

/** Redirects of next.config.ts: temporary (307), the query string kept. */
export const redirectMiddleware: HttpMiddleware = async (ctx: HttpRequestContext, next) => {
  const path = new URL(ctx.req.url).pathname;

  for (const [pattern, target] of redirects) {
    const match = path.match(pattern);
    if (match) {
      const search = new URL(ctx.req.url).search;
      return HttpResponse.redirect(`${target(match)}${search}`, 307);
    }
  }

  return next();
};

/** Headers of next.config.ts: CORS on the API, cache headers on the tracker scripts. */
export const headersMiddleware: HttpMiddleware = async (ctx: HttpRequestContext, next) => {
  const path = new URL(ctx.req.url).pathname;
  const response = await next();

  withHeaders(response, { 'X-DNS-Prefetch-Control': 'on' });
  if (isApiPath(path)) withHeaders(response, apiHeaders);
  if (isTrackerPath(path)) withHeaders(response, trackerHeaders);
  if (env('FORCE_SSL')) {
    withHeaders(response, {
      'Strict-Transport-Security': 'max-age=63072000; includeSubDomains; preload',
    });
  }

  return response;
};
