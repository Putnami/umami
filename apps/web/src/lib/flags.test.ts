import { afterEach, describe, expect, it, vi } from 'vitest';
import { flags, getDefaultFlagValues, getFlagValues, isFeatureEnabled } from './flags';

describe('flags', () => {
  it('keys every flag by its own flag key', () => {
    for (const [key, definition] of Object.entries(flags)) {
      expect(definition.key).toBe(key);
    }
  });

  it('declares a default value for every flag', () => {
    for (const definition of Object.values(flags)) {
      expect(definition.defaultValue).not.toBeUndefined();
    }
  });
});

describe('isFeatureEnabled', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('is off when FEATURE_FLAGS is not set', () => {
    vi.stubEnv('FEATURE_FLAGS', undefined);

    expect(isFeatureEnabled('example')).toBe(false);
  });

  it('is on when the key is listed', () => {
    vi.stubEnv('FEATURE_FLAGS', 'other,example');

    expect(isFeatureEnabled('example')).toBe(true);
  });

  it('ignores whitespace and case', () => {
    vi.stubEnv('FEATURE_FLAGS', ' other , Example ');

    expect(isFeatureEnabled('example')).toBe(true);
  });

  it('matches whole keys only', () => {
    vi.stubEnv('FEATURE_FLAGS', 'example-v2,eexample');

    expect(isFeatureEnabled('example')).toBe(false);
  });

  it('does not enable a flag for an empty key', () => {
    vi.stubEnv('FEATURE_FLAGS', 'example,');

    expect(isFeatureEnabled('')).toBe(false);
  });
});

describe('getFlagValues', () => {
  // Without the Flags SDK (it needs Next.js), every flag takes its default value.
  it('returns the default flag values', async () => {
    await expect(getFlagValues()).resolves.toEqual(getDefaultFlagValues());
  });
});
