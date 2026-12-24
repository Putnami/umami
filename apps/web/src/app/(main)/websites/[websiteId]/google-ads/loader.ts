import { loader } from '@putnami/web';

export default loader(async () => {
  // A Cloud integration: not found outside Cloud mode, as notFound() answered on Next.js.
  if (!process.env.CLOUD_MODE) {
    throw new Response('Not found', { status: 404 });
  }

  return {};
});
