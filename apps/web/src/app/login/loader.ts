import { loader } from '@putnami/web';

// The Next.js page read these on the server and rendered nothing when either is set.
export default loader(() => ({
  hidden: !!(process.env['DISABLE_LOGIN'] || process.env['CLOUD_MODE']),
}));
