import { resolve } from 'node:path';
import { api, application, http, logger, staticFiles } from '@putnami/application';
import { react } from '@putnami/web';
import { nextHeaders, nextRedirects, nextRewrites } from '@/lib/next-config';

function server() {
  const plugin = http().use(nextHeaders()).use(nextRedirects());

  for (const rewrite of nextRewrites()) {
    plugin.rewrite(rewrite);
  }

  return plugin;
}

export const app = () =>
  application()
    .use(logger())
    .use(server())
    .use(staticFiles())
    .use(api({ prefix: '/api' }))
    .use(api({ scanPath: resolve(import.meta.dir, 'routes') }))
    .use(react());
