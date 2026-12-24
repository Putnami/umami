import { badRequest, notFound, serverError } from '@/lib/response';

// Route handlers declare their own concrete `params` shapes; `any` keeps the table assignable.
type RouteHandler = (request: Request, context: { params: Promise<any> }) => Promise<Response>;

type RouteModule = Partial<Record<'GET' | 'POST' | 'PUT' | 'DELETE', RouteHandler>>;

export interface DispatchRoute {
  method: 'GET' | 'POST';
  path: `/api/${string}`;
  load: () => Promise<RouteModule>;
}

/**
 * The API routes the embedded MCP server may call, dispatched in-process (no loopback HTTP).
 * Anything not listed here is unreachable from MCP.
 */
export const MCP_DISPATCH_ROUTES: readonly DispatchRoute[] = [
  {
    method: 'GET',
    path: '/api/me',
    load: () => import('@/api/me/route').then(m => ({ ...m, GET: m.handleGET })),
  },
  {
    method: 'GET',
    path: '/api/websites',
    load: () =>
      import('@/api/websites/route').then(m => ({ ...m, GET: m.handleGET, POST: m.handlePOST })),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}',
    load: () =>
      import('@/api/websites/[websiteId]/route').then(m => ({
        ...m,
        GET: m.handleGET,
        POST: m.handlePOST,
        DELETE: m.handleDELETE,
      })),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/active',
    load: () =>
      import('@/api/websites/[websiteId]/active/route').then(m => ({ ...m, GET: m.handleGET })),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/daterange',
    load: () =>
      import('@/api/websites/[websiteId]/daterange/route').then(m => ({ ...m, GET: m.handleGET })),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/stats',
    load: () =>
      import('@/api/websites/[websiteId]/stats/route').then(m => ({ ...m, GET: m.handleGET })),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/pageviews',
    load: () =>
      import('@/api/websites/[websiteId]/pageviews/route').then(m => ({ ...m, GET: m.handleGET })),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/metrics',
    load: () =>
      import('@/api/websites/[websiteId]/metrics/route').then(m => ({ ...m, GET: m.handleGET })),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/metrics/expanded',
    load: () =>
      import('@/api/websites/[websiteId]/metrics/expanded/route').then(m => ({
        ...m,
        GET: m.handleGET,
      })),
  },
  {
    method: 'GET',
    path: '/api/realtime/{websiteId}',
    load: () => import('@/api/realtime/[websiteId]/route').then(m => ({ ...m, GET: m.handleGET })),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/events',
    load: () =>
      import('@/api/websites/[websiteId]/events/route').then(m => ({ ...m, GET: m.handleGET })),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/events/stats',
    load: () =>
      import('@/api/websites/[websiteId]/events/stats/route').then(m => ({
        ...m,
        GET: m.handleGET,
      })),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/events/series',
    load: () =>
      import('@/api/websites/[websiteId]/events/series/route').then(m => ({
        ...m,
        GET: m.handleGET,
      })),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/event-data',
    load: () =>
      import('@/api/websites/[websiteId]/event-data/route').then(m => ({ ...m, GET: m.handleGET })),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/event-data/stats',
    load: () =>
      import('@/api/websites/[websiteId]/event-data/stats/route').then(m => ({
        ...m,
        GET: m.handleGET,
      })),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/event-data/properties',
    load: () =>
      import('@/api/websites/[websiteId]/event-data/properties/route').then(m => ({
        ...m,
        GET: m.handleGET,
      })),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/event-data/values',
    load: () =>
      import('@/api/websites/[websiteId]/event-data/values/route').then(m => ({
        ...m,
        GET: m.handleGET,
      })),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/sessions',
    load: () =>
      import('@/api/websites/[websiteId]/sessions/route').then(m => ({ ...m, GET: m.handleGET })),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/sessions/stats',
    load: () =>
      import('@/api/websites/[websiteId]/sessions/stats/route').then(m => ({
        ...m,
        GET: m.handleGET,
      })),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/sessions/{sessionId}',
    load: () =>
      import('@/api/websites/[websiteId]/sessions/[sessionId]/route').then(m => ({
        ...m,
        GET: m.handleGET,
        DELETE: m.handleDELETE,
      })),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/sessions/{sessionId}/activity',
    load: () =>
      import('@/api/websites/[websiteId]/sessions/[sessionId]/activity/route').then(m => ({
        ...m,
        GET: m.handleGET,
      })),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/sessions/{sessionId}/properties',
    load: () =>
      import('@/api/websites/[websiteId]/sessions/[sessionId]/properties/route').then(m => ({
        ...m,
        GET: m.handleGET,
      })),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/attribution',
    load: () =>
      import('@/api/websites/[websiteId]/attribution/route').then(m => ({
        ...m,
        GET: m.handleGET,
      })),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/breakdown',
    load: () =>
      import('@/api/websites/[websiteId]/breakdown/route').then(m => ({ ...m, GET: m.handleGET })),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/funnels/stats',
    load: () =>
      import('@/api/websites/[websiteId]/funnels/stats/route').then(m => ({
        ...m,
        GET: m.handleGET,
      })),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/funnels',
    load: () =>
      import('@/api/websites/[websiteId]/funnels/route').then(m => ({
        ...m,
        GET: m.handleGET,
        POST: m.handlePOST,
      })),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/funnels/{funnelId}/stats',
    load: () =>
      import('@/api/websites/[websiteId]/funnels/[funnelId]/stats/route').then(m => ({
        ...m,
        GET: m.handleGET,
      })),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/goals',
    load: () =>
      import('@/api/websites/[websiteId]/goals/route').then(m => ({
        ...m,
        GET: m.handleGET,
        POST: m.handlePOST,
      })),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/goals/{goalId}/stats',
    load: () =>
      import('@/api/websites/[websiteId]/goals/[goalId]/stats/route').then(m => ({
        ...m,
        GET: m.handleGET,
      })),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/segments',
    load: () =>
      import('@/api/websites/[websiteId]/segments/route').then(m => ({
        ...m,
        GET: m.handleGET,
        POST: m.handlePOST,
      })),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/annotations',
    load: () =>
      import('@/api/websites/[websiteId]/annotations/route').then(m => ({
        ...m,
        GET: m.handleGET,
        POST: m.handlePOST,
      })),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/performance/stats',
    load: () =>
      import('@/api/websites/[websiteId]/performance/stats/route').then(m => ({
        ...m,
        GET: m.handleGET,
      })),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/performance/chart',
    load: () =>
      import('@/api/websites/[websiteId]/performance/chart/route').then(m => ({
        ...m,
        GET: m.handleGET,
      })),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/performance/metrics',
    load: () =>
      import('@/api/websites/[websiteId]/performance/metrics/route').then(m => ({
        ...m,
        GET: m.handleGET,
      })),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/journeys',
    load: () =>
      import('@/api/websites/[websiteId]/journeys/route').then(m => ({ ...m, GET: m.handleGET })),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/retention',
    load: () =>
      import('@/api/websites/[websiteId]/retention/route').then(m => ({ ...m, GET: m.handleGET })),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/utm/metrics',
    load: () =>
      import('@/api/websites/[websiteId]/utm/metrics/route').then(m => ({
        ...m,
        GET: m.handleGET,
      })),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/revenue/stats',
    load: () =>
      import('@/api/websites/[websiteId]/revenue/stats/route').then(m => ({
        ...m,
        GET: m.handleGET,
      })),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/revenue/chart',
    load: () =>
      import('@/api/websites/[websiteId]/revenue/chart/route').then(m => ({
        ...m,
        GET: m.handleGET,
      })),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/revenue/metrics',
    load: () =>
      import('@/api/websites/[websiteId]/revenue/metrics/route').then(m => ({
        ...m,
        GET: m.handleGET,
      })),
  },
];

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

interface CompiledRoute extends DispatchRoute {
  pattern: RegExp;
  paramNames: string[];
}

function compile(route: DispatchRoute): CompiledRoute {
  const paramNames: string[] = [];
  const source = route.path
    .split('/')
    .map(segment => {
      const match = /^\{([^}]+)}$/.exec(segment);

      if (match) {
        paramNames.push(match[1]);
        return '([^/]+)';
      }

      return escapeRegExp(segment);
    })
    .join('/');

  return { ...route, pattern: new RegExp(`^${source}/?$`), paramNames };
}

const compiledRoutes = MCP_DISPATCH_ROUTES.map(compile);

export function matchDispatchRoute(method: string, pathname: string) {
  const apiIndex = pathname.indexOf('/api/');
  const apiPath = apiIndex >= 0 ? pathname.slice(apiIndex) : pathname;
  const upper = method.toUpperCase();

  for (const route of compiledRoutes) {
    if (route.method !== upper) {
      continue;
    }

    const match = route.pattern.exec(apiPath);

    if (match) {
      const params: Record<string, string> = {};

      route.paramNames.forEach((name, index) => {
        params[name] = decodeURIComponent(match[index + 1]);
      });

      return { route, params };
    }
  }

  return null;
}

export type InProcessFetch = (input: string | URL, init?: RequestInit) => Promise<Response>;

/**
 * A `fetch` replacement that invokes App Router handlers directly. Used by the embedded MCP
 * endpoint so tool calls never leave the process, while still passing through the exact same
 * request parsing, authentication and permission checks as an external HTTP call.
 */
export function createInProcessFetch(): InProcessFetch {
  return async (input, init = {}) => {
    const url = new URL(input.toString());
    const method = (init.method ?? 'GET').toUpperCase();
    const matched = matchDispatchRoute(method, url.pathname);

    if (!matched) {
      return notFound({ message: `Route ${method} ${url.pathname} is not available to MCP.` });
    }

    let module: RouteModule;

    try {
      module = await matched.route.load();
    } catch (error) {
      return serverError(error);
    }

    const handler = module[method as keyof RouteModule];

    if (!handler) {
      return badRequest({ message: `Method ${method} is not supported.` });
    }

    const request = new Request(url, {
      method,
      headers: init.headers,
      body: init.body ?? undefined,
      signal: init.signal ?? undefined,
    });

    try {
      return await handler(request, { params: Promise.resolve(matched.params) });
    } catch (error) {
      return serverError(error);
    }
  };
}
