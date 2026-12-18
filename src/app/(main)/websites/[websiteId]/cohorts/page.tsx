import { page, Title, useParams } from '@putnami/web';
import { CohortsPage } from './CohortsPage';

function PageContent() {
  const { websiteId } = useParams();

  return <CohortsPage websiteId={websiteId} />;
}

export default page().render(function PageContentPage() {
  return (
    <>
      <Title>Cohorts | Umami</Title>
      <PageContent />
    </>
  );
});
