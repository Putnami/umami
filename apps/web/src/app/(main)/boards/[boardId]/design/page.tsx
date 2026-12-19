import { page, useParams } from '@putnami/web';
import { BoardDesignPage } from '../../../../../lib/main/boards/[boardId]/BoardEditPage';

export default page().render(function () {
  const { boardId } = useParams<{ boardId: string }>();

  return <BoardDesignPage boardId={boardId} />;
});

export const metadata = {
  title: 'Design Board',
};
