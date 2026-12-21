import { withTitle } from '@/lib/page-title';
import { page, useParams } from '@putnami/web';
import { PerformancePage } from './PerformancePage';

export default page().render(
  withTitle('Performance | Umami', () => {
    const { websiteId } = useParams<{ websiteId: string }>();

    return <PerformancePage websiteId={websiteId} />;
  }),
);
