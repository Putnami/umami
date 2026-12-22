/** A flag as the Flags SDK declares it (`flag()` of `flags/next`): its definition and evaluator. */
export interface FlagDefinition<T> {
  (): Promise<T>;
  key: string;
  defaultValue: T;
  description?: string;
  origin?: string;
  options?: { value: T; label?: string }[];
}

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
 * Feature flags, declared with the Flags SDK (https://flags-sdk.dev).
 *
 * Server-side only. The object key is the flag key, so it matches the name shown in
 * the Vercel Flags Explorer, the key read on the client with `useFlag`, and the value
 * listed in FEATURE_FLAGS.
 *
 * Every flag must have a `defaultValue` so the app keeps working if a flag cannot be evaluated.
 */
export const flags: Record<string, FlagDefinition<boolean>> = {};

export type FlagKey = keyof typeof flags;

export type FlagValues = {
  [K in FlagKey]: Awaited<ReturnType<(typeof flags)[K]>>;
};

export function getDefaultFlagValues(): FlagValues {
  return Object.fromEntries(
    Object.entries(flags).map(([key, definition]) => [key, definition.defaultValue]),
  ) as FlagValues;
}

/**
 * Evaluates every flag. Falls back to default values rather than failing the page.
 * `evaluate()` of `flags/next` read the Flags Explorer override cookie through
 * `next/headers`; without Next.js each flag runs its own evaluator.
 */
export async function getFlagValues(): Promise<FlagValues> {
  try {
    const entries = await Promise.all(
      Object.entries(flags).map(async ([key, definition]) => [key, await definition()] as const),
    );
    return Object.fromEntries(entries) as FlagValues;
  } catch (error) {
    console.error('Failed to evaluate feature flags, using defaults.', error);
    return getDefaultFlagValues();
  }
}

/** The definitions the Vercel Flags Explorer lists (`getProviderData` of `flags/next`). */
export function getProviderData() {
  const definitions = Object.fromEntries(
    Object.values(flags).map(definition => [
      definition.key,
      {
        options: definition.options,
        origin: definition.origin,
        description: definition.description,
        defaultValue: definition.defaultValue,
        declaredInCode: true,
      },
    ]),
  );

  return { definitions, hints: [] };
}
