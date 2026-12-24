import { loader } from '@putnami/web';
import { getConfig } from '@/lib/config';
import { getFlagValues } from '@/lib/flags';

// Runs on each request, so the config reflects the runtime environment.
export default loader(async () => {
  if (process.env.DISABLE_UI) {
    return { disableUi: true as const };
  }

  return { disableUi: false as const, config: getConfig(), flags: await getFlagValues() };
});
