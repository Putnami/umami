import { loader } from '@putnami/web';
import { getLink } from '@/queries/prisma';

export default loader(async ctx => {
  const entity = await getLink(ctx.params['linkId']);

  return { found: !!entity && !entity.deletedAt };
});
