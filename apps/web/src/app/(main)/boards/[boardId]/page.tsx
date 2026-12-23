import { page, useParams } from '@putnami/web';
import { withTitle } from '@/lib/page-title';
import { BoardViewPage } from './BoardViewPage';

export default page().render(
  withTitle('Board | Umami', () => {
    const { boardId } = useParams<{ boardId: string }>();

    return <BoardViewPage boardId={boardId} />;
  }),
);
