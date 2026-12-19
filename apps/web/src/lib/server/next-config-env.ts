import pkg from '../../../../umami-next/package.json' with { type: 'json' };

/**
 * The `env` block of the former next.config.ts: Next.js inlined these names into server and
 * client code. The server reads them from process.env, so set them once at startup.
 */
export const configEnv: Record<string, string> = {
  apiUrl: process.env.API_URL || '',
  basePath: process.env.BASE_PATH || '',
  cloudMode: process.env.CLOUD_MODE || '',
  cloudUrl: process.env.CLOUD_URL || '',
  currentVersion: pkg.version,
  defaultCurrency: process.env.DEFAULT_CURRENCY || '',
  defaultLocale: process.env.DEFAULT_LOCALE || '',
  selfTrack: process.env.UMAMI_SELF_TRACK || '',
  selfRecord: process.env.UMAMI_SELF_RECORD || '',
};

for (const [key, value] of Object.entries(configEnv)) {
  process.env[key] ??= value;
}
