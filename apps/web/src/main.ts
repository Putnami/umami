import { resolve } from 'node:path';
import { api, application, http, logger, staticFiles } from '@putnami/application';
import { react } from '@putnami/web';
import { nextBridge } from './lib/next-bridge';
import { nextHeaders, nextRedirects, nextRewrite } from './lib/next-config';

export const app = () =>
  application()
    .use(logger())
    .use(
      http({
        // The app sets its own headers (next.config.ts), as Next.js did.
        securityHeaders: false,
        // The tracker posts to /api/send from any origin; the API authenticates with a bearer token.
        originGuard: false,
        // Next.js route handlers read bodies of any size (replays, imports).
        maxBodySizeBytes: 0,
      })
        .use(nextHeaders)
        .use(nextBridge)
        .use(nextRedirects)
        .rewrite(nextRewrite),
    )
    .use(api({ prefix: '/api' }))
    .use(api({ scanPath: resolve(import.meta.dir, 'routes') }))
    .use(staticFiles())
    .use(react());
