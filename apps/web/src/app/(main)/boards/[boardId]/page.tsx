import { page, useParams } from '@putnami/web';
import { withTitle } from '@/lib/page-title';
import { BoardViewPage } from './BoardViewPage';

export default page().render(withTitle('Board | Umami', function () {
  const { boardId } = useParams<{ boardId: string }>();

  return <BoardViewPage boardId={boardId} />;
}));

