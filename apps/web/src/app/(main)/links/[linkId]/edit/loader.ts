import { loader } from '@putnami/web';
import { getLink } from '@/queries/prisma';

export default loader(async ctx => {
  const item = await getLink(ctx.params['linkId']);

  return { exists: !!item && !item.deletedAt };
});
