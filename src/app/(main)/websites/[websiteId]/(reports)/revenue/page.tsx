import { page, Title, useParams } from '@putnami/web';
import { RevenuePage } from './RevenuePage';

function PageContent() {
  const { websiteId } = useParams();

  return <RevenuePage websiteId={websiteId} />;
}

export default page().render(function PageContentPage() {
  return (
    <>
      <Title>Revenue | Umami</Title>
      <PageContent />
    </>
  );
});
