import { page, Title, useParams } from '@putnami/web';
import { BoardEditPage } from './BoardEditPage';

function PageContent() {
  const { boardId } = useParams();

  return <BoardEditPage boardId={boardId} />;
}

export default page().render(function PageContentPage() {
  return (
    <>
      <Title>Edit Board | Umami</Title>
      <PageContent />
    </>
  );
});
