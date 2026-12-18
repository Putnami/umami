import { application, http, logger, staticFiles } from '@putnami/application';
import { react } from '@putnami/web';
import { routeTable } from './server/route-table';
import { routes } from './server/routes.gen';
import {
  apiPrefix,
  collectApiEndpoint,
  contentSecurityPolicy,
  headersMiddleware,
  redirectMiddleware,
  TRACKER_SCRIPT,
  trackerScriptNames,
} from './server/umami-config';

const securityHeaders = { contentSecurityPolicy, frameOptions: false } as const;

// Rewrites of next.config.ts, served as aliases of the route they pointed to.
const aliases: Array<[string, string]> = [
  ['/telemetry.js', '/api/scripts/telemetry'],
  ...routes
    .filter(route => route.path.startsWith('/compat/api/'))
    .map(route => [route.path.replace(/^\/compat/, ''), route.path] as [string, string]),
  ...(collectApiEndpoint ? [[collectApiEndpoint, '/api/send'] as [string, string]] : []),
  ...(apiPrefix
    ? routes
        .filter(route => route.path.startsWith('/api/'))
        .map(route => [`${apiPrefix}${route.path.slice(4)}`, route.path] as [string, string])
    : []),
];

export const app = () =>
  application()
    .use(logger())
    .use(http({ securityHeaders, originGuard: false }))
    .use(
      routeTable({
        aliases,
        middleware: [headersMiddleware, redirectMiddleware],
        // TRACKER_SCRIPT_NAME: alternative names of the tracker script.
        rewrites: trackerScriptNames.map(name => [name, TRACKER_SCRIPT] as [string, string]),
      }),
    )
    .use(staticFiles())
    .use(react({ securityHeaders, csrf: false }));
