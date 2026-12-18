import { page, Title, useParams } from '@putnami/web';
import { RealtimePage } from './RealtimePage';

function PageContent() {
  const { websiteId } = useParams();

  return <RealtimePage websiteId={websiteId} />;
}

export default page().render(function PageContentPage() {
  return (
    <>
      <Title>Real-time | Umami</Title>
      <PageContent />
    </>
  );
});
