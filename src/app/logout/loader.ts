import { loader } from '@putnami/web';

export default loader(() => ({
  disabled: !!(process.env.DISABLE_LOGIN || process.env.CLOUD_MODE),
}));
