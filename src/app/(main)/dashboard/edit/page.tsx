import { page, Title } from '@putnami/web';
import { DashboardEditPage } from '../DashboardEditPage';

function PageContent() {
  return <DashboardEditPage />;
}

export default page().render(function PageContentPage() {
  return (
    <>
      <Title>Edit Dashboard | Umami</Title>
      <PageContent />
    </>
  );
});
