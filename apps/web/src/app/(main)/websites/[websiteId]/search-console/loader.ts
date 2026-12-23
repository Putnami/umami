import { loader } from '@putnami/web';

// A Cloud integration: not found outside Cloud mode, as the Next.js page's notFound().
export default loader(() => {
  if (!process.env.cloudMode) {
    throw new Response('Not found', { status: 404 });
  }

  return {};
});
