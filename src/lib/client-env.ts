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

  // The lower-case names are the ones next.config inlined; they still win when set.
  const read = (name: keyof ClientEnv, variable: string) => env[name] ?? env[variable] ?? '';

  return {
    apiUrl: read('apiUrl', 'API_URL'),
    basePath: read('basePath', 'BASE_PATH'),
    cloudMode: read('cloudMode', 'CLOUD_MODE'),
    cloudUrl: read('cloudUrl', 'CLOUD_URL'),
    currentVersion: pkg.version,
    defaultCurrency: read('defaultCurrency', 'DEFAULT_CURRENCY'),
    defaultLocale: read('defaultLocale', 'DEFAULT_LOCALE'),
    selfTrack: read('selfTrack', 'UMAMI_SELF_TRACK'),
    selfRecord: read('selfRecord', 'UMAMI_SELF_RECORD'),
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

const hydrated = typeof window === 'undefined' ? undefined : fromHydrationData();

/** The settings: from the hydration data in a page, else read live from the environment. */
export const clientEnv = Object.defineProperties(
  {} as ClientEnv,
  Object.fromEntries(
    (Object.keys(getServerClientEnv()) as (keyof ClientEnv)[]).map(key => [
      key,
      { enumerable: true, get: () => (hydrated ?? getServerClientEnv())[key] },
    ]),
  ),
);
