import { page, Title } from '@putnami/web';
import { AdminTeamsPage } from './AdminTeamsPage';

function PageContent() {
  return <AdminTeamsPage />;
}

export default page().render(function PageContentPage() {
  return (
    <>
      <Title>Teams | Admin | Umami</Title>
      <PageContent />
    </>
  );
});
