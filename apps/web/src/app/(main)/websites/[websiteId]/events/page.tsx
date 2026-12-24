import { page, useParams } from '@putnami/web';
import { withTitle } from '@/lib/page-title';
import { EventsPage } from './EventsPage';

export default page().render(
  withTitle('Events | Umami', () => {
    const { websiteId } = useParams<{ websiteId: string }>();

    return <EventsPage websiteId={websiteId} />;
  }),
);
