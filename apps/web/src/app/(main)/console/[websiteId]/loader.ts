import { loader } from '@putnami/web';

export default loader(() => ({ enabled: !!process.env['ENABLE_TEST_CONSOLE'] }));
