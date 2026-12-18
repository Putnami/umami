import pkg from '../../package.json' with { type: 'json' };

/**
 * Public settings the browser code reads. Next.js inlined them at build time
 * (next.config `env`); they now come from the server environment, through the root
 * layout's loader data, which the page embeds before any bundle runs.
 */
export type ClientEnv = {
  apiUrl: string;
  basePath: string;
  cloudMode: string;
  cloudUrl: string;
  currentVersion: string;
  defaultCurrency: string;
  defaultLocale: string;
  selfTrack: string;
  selfRecord: string;
};

/** Reads the settings from the server environment. Server-side only. */
export function getServerClientEnv(): ClientEnv {
  const env: Record<string, string | undefined> = typeof process !== 'undefined' ? process.env : {};

  return {
    apiUrl: env.API_URL || '',
    basePath: env.BASE_PATH || '',
    cloudMode: env.CLOUD_MODE || '',
    cloudUrl: env.CLOUD_URL || '',
    currentVersion: pkg.version,
    defaultCurrency: env.DEFAULT_CURRENCY || '',
    defaultLocale: env.DEFAULT_LOCALE || '',
    selfTrack: env.UMAMI_SELF_TRACK || '',
    selfRecord: env.UMAMI_SELF_RECORD || '',
  };
}

function fromHydrationData(): ClientEnv | undefined {
  const loaderData = (globalThis as any).__staticRouterHydrationData?.loaderData ?? {};

  for (const value of Object.values(loaderData)) {
    if (value && typeof value === 'object' && 'clientEnv' in value) {
      return (value as { clientEnv: ClientEnv }).clientEnv;
    }
  }

  return undefined;
}

export const clientEnv: ClientEnv =
  typeof window === 'undefined'
    ? getServerClientEnv()
    : (fromHydrationData() ?? { ...getServerClientEnv(), currentVersion: pkg.version });
