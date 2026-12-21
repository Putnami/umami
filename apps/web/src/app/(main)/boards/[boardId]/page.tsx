import { withTitle } from '@/lib/page-title';
import { page, useParams } from '@putnami/web';
import { BoardViewPage } from './BoardViewPage';

export default page().render(
  withTitle('Board | Umami', () => {
    const { boardId } = useParams<{ boardId: string }>();

    return <BoardViewPage boardId={boardId} />;
  }),
);
