import { page, Title } from '@putnami/web';
import { WebsitesPage } from './WebsitesPage';

function PageContent() {
  return <WebsitesPage />;
}

export default page().render(function PageContentPage() {
  return (
    <>
      <Title>Websites | Umami</Title>
      <PageContent />
    </>
  );
});
