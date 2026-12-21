import { withTitle } from '@/lib/page-title';
import { page, useParams } from '@putnami/web';
import { JourneysPage } from './JourneysPage';

export default page().render(
  withTitle('Journeys | Umami', () => {
    const { websiteId } = useParams<{ websiteId: string }>();

    return <JourneysPage websiteId={websiteId} />;
  }),
);
