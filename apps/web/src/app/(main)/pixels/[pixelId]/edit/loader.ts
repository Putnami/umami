import { loader } from '@putnami/web';
import { getPixel } from '@/queries/prisma';

export default loader(async ctx => {
  const entity = await getPixel(ctx.params['pixelId']);

  return { exists: !!entity && !entity.deletedAt };
});
