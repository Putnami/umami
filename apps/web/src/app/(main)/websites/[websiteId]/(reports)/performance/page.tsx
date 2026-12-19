import { page, useParams } from '@putnami/web';
import { PerformancePage } from '../../../../../../lib/main/websites/[websiteId]/reports/performance/PerformancePage';

export default page().render(function () {
  const { websiteId } = useParams<{ websiteId: string }>();

  return <PerformancePage websiteId={websiteId} />;
});

export const metadata = {
  title: 'Performance',
};
