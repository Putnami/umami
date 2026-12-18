import { page, Title } from '@putnami/web';
import { AdminWebsitesPage } from './AdminWebsitesPage';

function PageContent() {
  return <AdminWebsitesPage />;
}

export default page().render(function PageContentPage() {
  return (
    <>
      <Title>Websites | Admin | Umami</Title>
      <PageContent />
    </>
  );
});
