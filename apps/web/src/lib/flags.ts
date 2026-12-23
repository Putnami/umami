/**
 * Whether a flag key is listed in FEATURE_FLAGS, a comma-separated list of enabled flags,
 * e.g. `FEATURE_FLAGS=example,other`. Whitespace and case are ignored.
 */
export function isFeatureEnabled(key: string): boolean {
  return ((typeof process === 'undefined' ? undefined : process.env.FEATURE_FLAGS) ?? '')
    .split(',')
    .map(value => value.trim().toLowerCase())
    .filter(Boolean)
    .includes(key.toLowerCase());
}

/**
 * Feature flags. The Next.js app declared them with the Flags SDK (`flags/next`), whose
 * evaluation reads Next.js request APIs and serves the Vercel Flags Explorer; no flag is
 * declared, so each flag is its default value here.
 *
 * Every flag must have a `defaultValue` so the app keeps working if a flag cannot be evaluated.
 */
export const flags: Record<string, { key: string; defaultValue: boolean }> = {};

export type FlagKey = keyof typeof flags;

export type FlagValues = {
  [K in FlagKey]: boolean;
};

export function getDefaultFlagValues(): FlagValues {
  return Object.fromEntries(
    Object.entries(flags).map(([key, definition]) => [key, definition.defaultValue]),
  ) as FlagValues;
}

/** Evaluates every flag for the current request. */
export async function getFlagValues(): Promise<FlagValues> {
  return getDefaultFlagValues();
}
