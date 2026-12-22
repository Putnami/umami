import { page, useParams, Title } from '@putnami/web';
import { EventsPage } from './EventsPage';

export default page().render(function () {
  const { websiteId } = useParams<{ websiteId: string }>();

  return (
    <>
      <Title>Events | Umami</Title>
      <EventsPage websiteId={websiteId} />
    </>
  );
});
