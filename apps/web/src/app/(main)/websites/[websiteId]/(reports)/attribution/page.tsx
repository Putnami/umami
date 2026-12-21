import { withTitle } from '@/lib/page-title';
import { page, useParams } from '@putnami/web';
import { AttributionPage } from './AttributionPage';

export default page().render(
  withTitle('Attribution | Umami', () => {
    const { websiteId } = useParams<{ websiteId: string }>();

    return <AttributionPage websiteId={websiteId} />;
  }),
);
