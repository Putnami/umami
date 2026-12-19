import { loader } from '@putnami/web';
import { getWebsite } from '@/queries/prisma';

export default loader(async ctx => {
  const websiteId = ctx.params['websiteId'];
  const website = await getWebsite(websiteId);

  return { exists: !!website && !website.deletedAt };
});
