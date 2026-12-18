import { page, Title, useParams } from '@putnami/web';
import { JourneysPage } from './JourneysPage';

function PageContent() {
  const { websiteId } = useParams();

  return <JourneysPage websiteId={websiteId} />;
}

export default page().render(function PageContentPage() {
  return (
    <>
      <Title>Journeys | Umami</Title>
      <PageContent />
    </>
  );
});
