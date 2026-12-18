import { page, Title } from '@putnami/web';
import { SharePage } from './[[...path]]/SharePage';

function PageContent() {
  return <SharePage />;
}

export default page().render(function PageContentPage() {
  return (
    <>
      <Title>Umami</Title>
      <PageContent />
    </>
  );
});
