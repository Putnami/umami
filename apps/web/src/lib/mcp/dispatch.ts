// Static imports: Bun's bundler, in the compiled executable, initialized zod after the MCP SDK
// used it when these routes were loaded with import() (a current gap of the build).
import * as route1 from '@/api/me/route';
import * as route2 from '@/api/websites/route';
import * as route3 from '@/api/websites/[websiteId]/route';
import * as route4 from '@/api/websites/[websiteId]/active/route';
import * as route5 from '@/api/websites/[websiteId]/daterange/route';
import * as route6 from '@/api/websites/[websiteId]/stats/route';
import * as route7 from '@/api/websites/[websiteId]/pageviews/route';
import * as route8 from '@/api/websites/[websiteId]/metrics/route';
import * as route9 from '@/api/websites/[websiteId]/metrics/expanded/route';
import * as route10 from '@/api/realtime/[websiteId]/route';
import * as route11 from '@/api/websites/[websiteId]/events/route';
import * as route12 from '@/api/websites/[websiteId]/events/stats/route';
import * as route13 from '@/api/websites/[websiteId]/events/series/route';
import * as route14 from '@/api/websites/[websiteId]/event-data/route';
import * as route15 from '@/api/websites/[websiteId]/event-data/stats/route';
import * as route16 from '@/api/websites/[websiteId]/event-data/properties/route';
import * as route17 from '@/api/websites/[websiteId]/event-data/values/route';
import * as route18 from '@/api/websites/[websiteId]/sessions/route';
import * as route19 from '@/api/websites/[websiteId]/sessions/stats/route';
import * as route20 from '@/api/websites/[websiteId]/sessions/[sessionId]/route';
import * as route21 from '@/api/websites/[websiteId]/sessions/[sessionId]/activity/route';
import * as route22 from '@/api/websites/[websiteId]/sessions/[sessionId]/properties/route';
import * as route23 from '@/api/websites/[websiteId]/attribution/route';
import * as route24 from '@/api/websites/[websiteId]/breakdown/route';
import * as route25 from '@/api/websites/[websiteId]/funnels/stats/route';
import * as route26 from '@/api/websites/[websiteId]/funnels/route';
import * as route27 from '@/api/websites/[websiteId]/funnels/[funnelId]/stats/route';
import * as route28 from '@/api/websites/[websiteId]/goals/route';
import * as route29 from '@/api/websites/[websiteId]/goals/[goalId]/stats/route';
import * as route30 from '@/api/websites/[websiteId]/segments/route';
import * as route31 from '@/api/websites/[websiteId]/annotations/route';
import * as route32 from '@/api/websites/[websiteId]/performance/stats/route';
import * as route33 from '@/api/websites/[websiteId]/performance/chart/route';
import * as route34 from '@/api/websites/[websiteId]/performance/metrics/route';
import * as route35 from '@/api/websites/[websiteId]/journeys/route';
import * as route36 from '@/api/websites/[websiteId]/retention/route';
import * as route37 from '@/api/websites/[websiteId]/utm/metrics/route';
import * as route38 from '@/api/websites/[websiteId]/revenue/stats/route';
import * as route39 from '@/api/websites/[websiteId]/revenue/chart/route';
import * as route40 from '@/api/websites/[websiteId]/revenue/metrics/route';
import { badRequest, notFound, serverError } from '@/lib/response';

// Route handlers declare their own concrete `params` shapes; `any` keeps the table assignable.
type RouteHandler = (request: Request, context: { params: Promise<any> }) => Promise<Response>;

type RouteModule = Partial<Record<'GET' | 'POST' | 'PUT' | 'DELETE', RouteHandler>>;

// The moved routes export endpoints as GET/POST; their Request handlers are handle<METHOD>.
const handlers = (route: Record<string, any>): RouteModule => ({
  GET: route.handleGET,
  POST: route.handlePOST,
  PUT: route.handlePUT,
  DELETE: route.handleDELETE,
});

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
  { method: 'GET', path: '/api/me', load: async () => handlers(route1) },
  { method: 'GET', path: '/api/websites', load: async () => handlers(route2) },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}',
    load: async () => handlers(route3),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/active',
    load: async () => handlers(route4),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/daterange',
    load: async () => handlers(route5),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/stats',
    load: async () => handlers(route6),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/pageviews',
    load: async () => handlers(route7),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/metrics',
    load: async () => handlers(route8),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/metrics/expanded',
    load: async () => handlers(route9),
  },
  {
    method: 'GET',
    path: '/api/realtime/{websiteId}',
    load: async () => handlers(route10),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/events',
    load: async () => handlers(route11),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/events/stats',
    load: async () => handlers(route12),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/events/series',
    load: async () => handlers(route13),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/event-data',
    load: async () => handlers(route14),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/event-data/stats',
    load: async () => handlers(route15),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/event-data/properties',
    load: async () => handlers(route16),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/event-data/values',
    load: async () => handlers(route17),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/sessions',
    load: async () => handlers(route18),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/sessions/stats',
    load: async () => handlers(route19),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/sessions/{sessionId}',
    load: async () => handlers(route20),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/sessions/{sessionId}/activity',
    load: async () => handlers(route21),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/sessions/{sessionId}/properties',
    load: async () => handlers(route22),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/attribution',
    load: async () => handlers(route23),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/breakdown',
    load: async () => handlers(route24),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/funnels/stats',
    load: async () => handlers(route25),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/funnels',
    load: async () => handlers(route26),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/funnels/{funnelId}/stats',
    load: async () => handlers(route27),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/goals',
    load: async () => handlers(route28),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/goals/{goalId}/stats',
    load: async () => handlers(route29),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/segments',
    load: async () => handlers(route30),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/annotations',
    load: async () => handlers(route31),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/performance/stats',
    load: async () => handlers(route32),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/performance/chart',
    load: async () => handlers(route33),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/performance/metrics',
    load: async () => handlers(route34),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/journeys',
    load: async () => handlers(route35),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/retention',
    load: async () => handlers(route36),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/utm/metrics',
    load: async () => handlers(route37),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/revenue/stats',
    load: async () => handlers(route38),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/revenue/chart',
    load: async () => handlers(route39),
  },
  {
    method: 'GET',
    path: '/api/websites/{websiteId}/revenue/metrics',
    load: async () => handlers(route40),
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
