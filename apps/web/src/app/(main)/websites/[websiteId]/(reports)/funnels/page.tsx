import { withTitle } from '@/lib/page-title';
import { page, useParams } from '@putnami/web';
import { FunnelsPage } from './FunnelsPage';

export default page().render(
  withTitle('Funnels | Umami', () => {
    const { websiteId } = useParams<{ websiteId: string }>();

    return <FunnelsPage websiteId={websiteId} />;
  }),
);
