import { loader } from '@putnami/web';

// Google Search Console is a Cloud integration.
export default loader(() => {
  if (!process.env.CLOUD_MODE) {
    throw new Response(null, { status: 404 });
  }

  return {};
});
