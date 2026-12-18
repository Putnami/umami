import { loader } from '@putnami/web';
import { getServerClientEnv } from '@/lib/client-env';
import { getConfig } from '@/lib/config';
import { getDefaultFlagValues } from '@/lib/flags';

// Read per request, so the config reflects the runtime environment.
export default loader(() => ({
  disableUi: !!process.env.DISABLE_UI,
  config: getConfig(),
  flags: getDefaultFlagValues(),
  clientEnv: getServerClientEnv(),
}));
