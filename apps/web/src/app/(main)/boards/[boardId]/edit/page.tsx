import { page, useParams } from '@putnami/web';
import { BoardEditPage } from '../../../../../lib/main/boards/[boardId]/edit/BoardEditPage';

export default page().render(() => {
  const { boardId } = useParams<{ boardId: string }>();

  return <BoardEditPage boardId={boardId} />;
});

export const metadata = {
  title: 'Edit Board',
};
