import { page, Title, useParams } from '@putnami/web';
import { BoardViewPage } from './BoardViewPage';

function PageContent() {
  const { boardId } = useParams();

  return <BoardViewPage boardId={boardId} />;
}

export default page().render(function PageContentPage() {
  return (
    <>
      <Title>Board | Umami</Title>
      <PageContent />
    </>
  );
});
