import { redirect } from '@putnami/application';
import { loader } from '@putnami/web';

export default loader(ctx => {
  if (ctx.params['boardId'] === 'create') {
    redirect('/boards');
  }

  return {};
});
