import { loader } from '@putnami/web';
import { getPixel } from '@/queries/prisma';

export default loader(async ctx => {
  const item = await getPixel(ctx.params['pixelId']);

  return { exists: !!item && !item.deletedAt };
});
