import {
  type HttpMiddleware,
  HttpPlugin,
  type HttpRequestContext,
  HttpResponse,
  type Module,
  type Plugin,
} from '@putnami/application';
import { routes } from './routes.gen';

/** A route handler module: one web-standard handler per exported HTTP method. */
export type RouteModule = Record<
  string,
  (
    request: Request,
    context: { params: Promise<Record<string, string>> },
  ) => Promise<Response> | Response
>;

/** Wraps a web `Response` so the HTTP server sends it as is (status, headers, body stream). */
export function toHttpResponse(response: Response): HttpResponse {
  const headers: [string, string][] = [];
  response.headers.forEach((value, key) => {
    if (key !== 'set-cookie') headers.push([key, value]);
  });
  for (const cookie of response.headers.getSetCookie()) headers.push(['set-cookie', cookie]);

  return new HttpResponse(response.body ?? undefined, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

/** Calls a route handler with the request and its path parameters. */
export function callRoute(
  handler: RouteModule[string],
  ctx: HttpRequestContext,
  params: Record<string, string> = ctx.params,
) {
  return Promise.resolve(handler(ctx.req, { params: Promise.resolve({ ...params }) })).then(
    toHttpResponse,
  );
}

export interface RouteTableOptions {
  /** Extra paths served by an existing route: `[path, target path]`. */
  aliases?: Array<[string, string]>;
  /** Middleware run before every request, in order. */
  middleware?: HttpMiddleware[];
  /** Paths answered by another path (a static file, for example): `[path, target path]`. */
  rewrites?: Array<[string, string]>;
}

/**
 * Registers every route handler of `routes.gen.ts` on the HTTP server, under the path
 * the file-system router gave it, plus the configured aliases.
 */
class RouteTablePlugin implements Plugin {
  constructor(private readonly options: RouteTableOptions) {}

  async warmup(owner: Module): Promise<void> {
    const http = await owner.ensurePlugin(HttpPlugin);

    for (const middleware of this.options.middleware ?? []) http.use(middleware);

    const rewrites = new Map(this.options.rewrites ?? []);
    if (rewrites.size) {
      http.rewrite((_request, path) => {
        const pathname = path.startsWith('/') ? path : `/${path}`;
        return rewrites.get(pathname);
      });
    }

    const byPath = new Map(routes.map(route => [route.path, route]));
    const entries = [
      ...routes.map(route => [route.path, route] as const),
      ...(this.options.aliases ?? []).flatMap(([alias, target]) => {
        const route = byPath.get(target);
        if (!route) throw new Error(`route alias ${alias}: no route at ${target}`);
        return [[alias, route] as const];
      }),
    ];

    for (const [path, route] of entries) {
      for (const method of route.methods) {
        http.route(
          method as never,
          path,
          async (ctx: HttpRequestContext) => callRoute((await route.load())[method], ctx),
          // The API authenticates with bearer tokens, never with cookies.
          { csrfExempt: true },
        );
      }
    }
  }
}

export function routeTable(options: RouteTableOptions = {}): Plugin {
  return new RouteTablePlugin(options);
}
