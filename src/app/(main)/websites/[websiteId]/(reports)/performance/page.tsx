import { page, Title, useParams } from '@putnami/web';
import { PerformancePage } from './PerformancePage';

function PageContent() {
  const { websiteId } = useParams();

  return <PerformancePage websiteId={websiteId} />;
}

export default page().render(function PageContentPage() {
  return (
    <>
      <Title>Performance | Umami</Title>
      <PageContent />
    </>
  );
});
