import { resolve } from 'node:path';
import { api, application, http, logger, staticFiles } from '@putnami/application';
import { react } from '@putnami/web';
import { nextConfigMiddleware, nextConfigRewrite } from '@/lib/next-config';

export const app = () =>
  application()
    .use(logger())
    .use(
      http({
        // The tracker posts from every site that embeds it, and the API reads no cookie.
        originGuard: false,
        // next.config set its own headers (CSP included); nextConfigMiddleware sets them.
        securityHeaders: false,
        // Next.js route handlers read bodies of any size (session replays, batches).
        maxBodySizeBytes: 50 * 1024 * 1024,
      })
        .rewrite(nextConfigRewrite)
        .use(nextConfigMiddleware),
    )
    .use(staticFiles())
    .use(api({ prefix: '/api' }))
    .use(api({ scanPath: resolve(import.meta.dir, 'routes') }))
    .use(react());
