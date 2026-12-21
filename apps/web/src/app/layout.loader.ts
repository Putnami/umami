import { loader } from '@putnami/web';
import { getConfig } from '@/lib/config';
import { getFlagValues } from '@/lib/flags';

// Read per request, so the config reflects the runtime environment, not the build's.
export default loader(async () => ({
  disabled: !!process.env.DISABLE_UI,
  config: getConfig(),
  flags: await getFlagValues(),
}));
