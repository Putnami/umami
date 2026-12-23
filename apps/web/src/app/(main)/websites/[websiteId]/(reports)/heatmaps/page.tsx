import { page, useParams } from '@putnami/web';
import { withTitle } from '@/lib/page-title';
import { HeatmapsPage } from './HeatmapsPage';

export default page().render(
  withTitle('Heatmaps | Umami', () => {
    const { websiteId } = useParams<{ websiteId: string }>();

    return <HeatmapsPage websiteId={websiteId} />;
  }),
);
