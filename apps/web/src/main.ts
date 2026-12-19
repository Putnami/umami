import './lib/server/next-config-env';
import { resolve } from 'node:path';
import { api, application, http, logger, staticFiles } from '@putnami/application';
import { react } from '@putnami/web';
import { nextBridgeMiddleware } from './lib/server/next-bridge';
import { nextConfigMiddleware, rewritePath } from './lib/server/next-config';

export const app = () =>
  application()
    .use(logger())
    .use(http().rewrite(rewritePath).use(nextConfigMiddleware).use(nextBridgeMiddleware))
    // The route handlers of the former src/app/api, served under /api as before.
    .use(api({ prefix: '/api' }))
    // The route handlers that lived outside /api: /p/:slug, /q/:slug and /mcp.
    .use(api({ scanPath: resolve(import.meta.dir, 'routes') }))
    // The files of public/ (icons, intl messages, the tracker and recorder scripts).
    .use(staticFiles())
    .use(react());
