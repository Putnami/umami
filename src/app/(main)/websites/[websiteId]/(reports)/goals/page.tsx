import { page, Title, useParams } from '@putnami/web';
import { GoalsPage } from './GoalsPage';

function PageContent() {
  const { websiteId } = useParams();

  return <GoalsPage websiteId={websiteId} />;
}

export default page().render(function PageContentPage() {
  return (
    <>
      <Title>Goals | Umami</Title>
      <PageContent />
    </>
  );
});
