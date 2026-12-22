import { redirect } from '@putnami/application';
import { loader } from '@putnami/web';

export default loader(async ctx => {
  if (ctx.params['boardId'] === 'create') {
    throw redirect('/boards');
  }

  return {};
});
