import { loader } from '@putnami/web';

export default loader(async () => ({ enabled: !!process.env.ENABLE_TEST_CONSOLE }));
