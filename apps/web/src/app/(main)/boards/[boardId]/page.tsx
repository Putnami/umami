import { page, useParams, Title } from '@putnami/web';
import { redirect } from '@/lib/next/navigation';
import { BoardViewPage } from '../../../../lib/main/boards/[boardId]/BoardViewPage';

function PageContent() {
  const { boardId } = useParams<{ boardId: string }>();

  if (boardId === 'create') {
    redirect('/boards');
  }

  return <BoardViewPage boardId={boardId} />;
}

// The title of the former `metadata` export, in the template of the Next.js layout.
export default page().render(() => (
  <>
    <Title>{'Board | Umami'}</Title>
    <PageContent />
  </>
));
