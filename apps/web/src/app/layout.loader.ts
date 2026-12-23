import { loader } from '@putnami/web';
import { getConfig } from '@/lib/config';
import { getFlagValues } from '@/lib/flags';

// The server reads of the Next.js root layout, on each request so the runtime
// environment applies.
export default loader(async () => {
  return {
    disableUi: !!process.env['DISABLE_UI'],
    config: getConfig(),
    flags: await getFlagValues(),
  };
});
