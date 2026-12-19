import { page, useParams, Title } from '@putnami/web';
import { BoardDesignPage } from '../../../../../lib/main/boards/[boardId]/BoardEditPage';

function PageContent() {
  const { boardId } = useParams<{ boardId: string }>();

  return <BoardDesignPage boardId={boardId} />;
}

// The title of the former `metadata` export, in the template of the Next.js layout.
export default page().render(() => (
  <>
    <Title>{'Design Board | Umami'}</Title>
    <PageContent />
  </>
));
