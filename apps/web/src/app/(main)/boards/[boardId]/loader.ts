import { loader } from '@putnami/web';

export default loader(async ctx => {
  if (ctx.params.boardId === 'create') {
    throw new Response(null, { status: 307, headers: { Location: '/boards' } });
  }

  return {};
});
