import { resolve } from 'node:path';
import { api, application, http, logger, staticFiles } from '@putnami/application';
import { react } from '@putnami/web';
import { getAppSecret } from '@/lib/app-secret';
import { getContentSecurityPolicy } from '@/lib/csp';
import { httpConfig, rewrites } from '@/lib/http-config';
import { nextBridge } from '@/lib/next-bridge';

// Was instrumentation.ts: deployment secrets are required when the server starts.
export function register() {
  getAppSecret();
}

export const app = () =>
  application()
    .use(logger())
    .use(
      http()
        // The headers Next.js sent: its CSP (frames allowed from ALLOWED_FRAME_URLS, so no
        // X-Frame-Options), HSTS only with FORCE_SSL (set by httpConfig).
        .useSecurityHeaders({
          contentSecurityPolicy: getContentSecurityPolicy(),
          frameOptions: false,
          strictTransportSecurity: false,
          permissionsPolicy: false,
        })
        .use(httpConfig)
        .use(nextBridge)
        .rewrite(rewrites),
    )
    .use(api({ prefix: '/api' }))
    .use(api({ scanPath: resolve(import.meta.dir, 'routes') }))
    .use(staticFiles())
    .use(react());
