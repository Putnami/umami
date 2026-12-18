import { page, Title, useParams } from '@putnami/web';
import { ComparePage } from './ComparePage';

function PageContent() {
  const { websiteId } = useParams();

  return <ComparePage websiteId={websiteId} />;
}

export default page().render(function PageContentPage() {
  return (
    <>
      <Title>Compare | Umami</Title>
      <PageContent />
    </>
  );
});
