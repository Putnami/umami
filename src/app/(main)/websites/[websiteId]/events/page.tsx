import { page, Title, useParams } from '@putnami/web';
import { EventsPage } from './EventsPage';

function PageContent() {
  const { websiteId } = useParams();

  return <EventsPage websiteId={websiteId} />;
}

export default page().render(function PageContentPage() {
  return (
    <>
      <Title>Events | Umami</Title>
      <PageContent />
    </>
  );
});
