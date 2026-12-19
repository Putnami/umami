import { loader } from '@putnami/web';
import { getConfig } from '@/lib/config';
import { getDefaultFlagValues } from '@/lib/flags';
import { configEnv } from '@/lib/server/next-config-env';

// Read at request time, so the config reflects the runtime environment, as Next.js did with
// `connection()`. The Flags SDK evaluation (`flags/next`) needs Next.js request APIs; no flag
// is declared, so the defaults are the values.
export default loader(async () => ({
  disableUI: !!process.env.DISABLE_UI,
  config: getConfig(),
  flags: getDefaultFlagValues(),
  env: configEnv,
}));
