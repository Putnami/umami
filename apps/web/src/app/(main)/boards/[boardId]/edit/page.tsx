import { page, useParams } from '@putnami/web';
import { withTitle } from '@/lib/page-title';
import { BoardEditPage } from './BoardEditPage';

export default page().render(withTitle('Edit Board | Umami', function () {
  const { boardId } = useParams<{ boardId: string }>();

  return <BoardEditPage boardId={boardId} />;
}));

