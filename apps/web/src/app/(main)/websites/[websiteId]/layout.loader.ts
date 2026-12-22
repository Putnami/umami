import { loader } from '@putnami/web';
import { getWebsite } from '@/queries/prisma';

export default loader(async ctx => {
  const website = await getWebsite(ctx.params['websiteId']);

  return { exists: !!website && !website.deletedAt };
});
