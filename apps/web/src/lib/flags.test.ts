import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  type FlagDefinition,
  flags,
  getDefaultFlagValues,
  getFlagValues,
  isFeatureEnabled,
} from './flags';

function declare(key: string, evaluate: () => Promise<boolean>) {
  const definition = Object.assign(evaluate, {
    key,
    defaultValue: false,
  }) as FlagDefinition<boolean>;
  flags[key] = definition;
  return definition;
}

afterEach(() => {
  for (const key of Object.keys(flags)) delete flags[key];
});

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
  it('returns the evaluated flag values', async () => {
    declare('example', async () => true);

    await expect(getFlagValues()).resolves.toEqual({ example: true });
  });

  it('falls back to default values when evaluation fails', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    declare('example', async () => {
      throw new Error('flags: Missing FLAGS_SECRET');
    });

    await expect(getFlagValues()).resolves.toEqual(getDefaultFlagValues());
  });
});
