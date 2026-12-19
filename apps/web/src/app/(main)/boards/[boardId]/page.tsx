import { page, useParams } from '@putnami/web';
import { redirect } from '@/lib/next/navigation';
import { BoardViewPage } from '../../../../lib/main/boards/[boardId]/BoardViewPage';

export default page().render(function () {
  const { boardId } = useParams<{ boardId: string }>();

  if (boardId === 'create') {
    redirect('/boards');
  }

  return <BoardViewPage boardId={boardId} />;
});

export const metadata = {
  title: 'Board',
};
