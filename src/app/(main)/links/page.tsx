import { page, Title } from '@putnami/web';
import { LinksPage } from './LinksPage';

function PageContent() {
  return <LinksPage />;
}

export default page().render(function PageContentPage() {
  return (
    <>
      <Title>Links | Umami</Title>
      <PageContent />
    </>
  );
});
