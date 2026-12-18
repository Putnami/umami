import { page, Title } from '@putnami/web';
import { DashboardViewPage } from './DashboardViewPage';

function PageContent() {
  return <DashboardViewPage />;
}

export default page().render(function PageContentPage() {
  return (
    <>
      <Title>Dashboard | Umami</Title>
      <PageContent />
    </>
  );
});
