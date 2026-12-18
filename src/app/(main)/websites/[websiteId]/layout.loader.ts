import { loader } from '@putnami/web';

// The website pages render nothing for a missing or deleted website.
export default loader(async ctx => {
  const { getWebsite } = await import('@/queries/prisma');
  const website = await getWebsite(ctx.params['websiteId']);

  return { exists: !!website && !website.deletedAt };
});
