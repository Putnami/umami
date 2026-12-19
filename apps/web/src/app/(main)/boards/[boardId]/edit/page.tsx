import { page, useParams, Title } from '@putnami/web';
import { BoardEditPage } from '../../../../../lib/main/boards/[boardId]/edit/BoardEditPage';

function PageContent() {
  const { boardId } = useParams<{ boardId: string }>();

  return <BoardEditPage boardId={boardId} />;
}

// The title of the former `metadata` export, in the template of the Next.js layout.
export default page().render(() => (
  <>
    <Title>{'Edit Board | Umami'}</Title>
    <PageContent />
  </>
));
