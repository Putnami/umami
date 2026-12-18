import { page, Title, useParams } from '@putnami/web';
import { SegmentsPage } from './SegmentsPage';

function PageContent() {
  const { websiteId } = useParams();

  return <SegmentsPage websiteId={websiteId} />;
}

export default page().render(function PageContentPage() {
  return (
    <>
      <Title>Segments | Umami</Title>
      <PageContent />
    </>
  );
});
