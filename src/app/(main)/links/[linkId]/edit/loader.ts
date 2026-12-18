import { loader } from '@putnami/web';

// The page renders nothing for a missing or deleted link, as the server component did.
export default loader(async ctx => {
  const { getLink } = await import('@/queries/prisma');
  const link = await getLink(ctx.params['linkId']);

  return { exists: !!link && !link.deletedAt };
});
