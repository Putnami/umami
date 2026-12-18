import { loader } from '@putnami/web';

// The page renders nothing for a missing or deleted pixel, as the server component did.
export default loader(async ctx => {
  const { getPixel } = await import('@/queries/prisma');
  const pixel = await getPixel(ctx.params['pixelId']);

  return { exists: !!pixel && !pixel.deletedAt };
});
