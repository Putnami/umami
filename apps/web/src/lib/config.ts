import { isRelationalOnly } from '@/lib/db';

export type Config = {
  cloudMode: boolean;
  faviconUrl?: string;
  linksUrl?: string;
  pixelsUrl?: string;
  privateMode: boolean;
  sessionDeletionEnabled: boolean;
  telemetryDisabled: boolean;
  trackerScriptName?: string;
  updatesDisabled: boolean;
};

/**
 * Server-side only. Reads runtime environment values that the client needs.
 * Must be called at request time (not build time) so Docker/runtime env is honored.
 */
export function getConfig(): Config {
  return {
    cloudMode: !!(typeof process === 'undefined' ? undefined : process.env.CLOUD_MODE),
    faviconUrl: typeof process === 'undefined' ? undefined : process.env.FAVICON_URL,
    linksUrl: typeof process === 'undefined' ? undefined : process.env.LINKS_URL,
    pixelsUrl: typeof process === 'undefined' ? undefined : process.env.PIXELS_URL,
    privateMode: !!(typeof process === 'undefined' ? undefined : process.env.PRIVATE_MODE),
    sessionDeletionEnabled: isRelationalOnly(),
    telemetryDisabled: !!(typeof process === 'undefined'
      ? undefined
      : process.env.DISABLE_TELEMETRY),
    trackerScriptName: typeof process === 'undefined' ? undefined : process.env.TRACKER_SCRIPT_NAME,
    updatesDisabled: !!(typeof process === 'undefined' ? undefined : process.env.DISABLE_UPDATES),
  };
}
