import { loader } from '@putnami/web';

export default loader(async () => ({
  disabled: !!(process.env.DISABLE_LOGIN || process.env.CLOUD_MODE),
}));
