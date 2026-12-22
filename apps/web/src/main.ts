import { resolve } from 'node:path';
import { api, application, http, logger, staticFiles } from '@putnami/application';
import { react } from '@putnami/web';
import { getAppSecret } from '@/lib/app-secret';
import { getContentSecurityPolicy } from '@/lib/csp';
import { flagsDiscovery } from '@/lib/flags-discovery';
import { httpConfig, rewrites } from '@/lib/http-config';
import { nextBridge } from '@/lib/next-bridge';

// Was instrumentation.ts: deployment secrets are required when the server starts, not while
// the build checks that the executable starts (as Next.js skipped its production build phase).
export function register() {
  if (!process.env.PUTNAMI_START_CHECK) {
    getAppSecret();
  }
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
        .use(flagsDiscovery)
        .use(nextBridge)
        .rewrite(rewrites),
    )
    .use(api({ prefix: '/api' }))
    .use(api({ scanPath: resolve(import.meta.dir, 'routes') }))
    .use(staticFiles())
    .use(react());
