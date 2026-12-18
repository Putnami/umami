import { page, Title } from '@putnami/web';
import { AdminSecurityPage } from './AdminSecurityPage';

function PageContent() {
  return <AdminSecurityPage />;
}

export default page().render(function PageContentPage() {
  return (
    <>
      <Title>Security | Admin | Umami</Title>
      <PageContent />
    </>
  );
});
