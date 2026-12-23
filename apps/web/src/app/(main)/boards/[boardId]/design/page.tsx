import { page, useParams } from '@putnami/web';
import { withTitle } from '@/lib/page-title';
import { BoardDesignPage } from '../BoardEditPage';

export default page().render(
  withTitle('Design Board | Umami', () => {
    const { boardId } = useParams<{ boardId: string }>();

    return <BoardDesignPage boardId={boardId} />;
  }),
);
