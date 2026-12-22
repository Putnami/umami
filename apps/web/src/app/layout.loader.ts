import { loader } from '@putnami/web';
import { getConfig } from '@/lib/config';
import { getFlagValues } from '@/lib/flags';

// The root layout's server reads: rendered per request, so the config reflects the runtime env.
export default loader(async () => ({
  disableUI: !!process.env.DISABLE_UI,
  config: getConfig(),
  flags: await getFlagValues(),
}));
