import { page, Title } from '@putnami/web';
import { BoardsPage } from './BoardsPage';

function PageContent() {
  return <BoardsPage />;
}

export default page().render(function PageContentPage() {
  return (
    <>
      <Title>Boards | Umami</Title>
      <PageContent />
    </>
  );
});
