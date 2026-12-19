import { page, useParams } from '@putnami/web';
import { EventsPage } from '../../../../../lib/main/websites/[websiteId]/events/EventsPage';

export default page().render(function () {
  const { websiteId } = useParams<{ websiteId: string }>();

  return <EventsPage websiteId={websiteId} />;
});

export const metadata = {
  title: 'Events',
};
