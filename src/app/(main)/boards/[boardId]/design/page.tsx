import { page, Title, useParams } from '@putnami/web';
import { BoardDesignPage } from '../BoardEditPage';

function PageContent() {
  const { boardId } = useParams();

  return <BoardDesignPage boardId={boardId} />;
}

export default page().render(function PageContentPage() {
  return (
    <>
      <Title>Design Board | Umami</Title>
      <PageContent />
    </>
  );
});
