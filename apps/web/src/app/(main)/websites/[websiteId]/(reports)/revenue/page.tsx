import { page, useParams } from '@putnami/web';
import { RevenuePage } from '../../../../../../lib/main/websites/[websiteId]/reports/revenue/RevenuePage';

export default page().render(function () {
  const { websiteId } = useParams<{ websiteId: string }>();

  return <RevenuePage websiteId={websiteId} />;
});

export const metadata = {
  title: 'Revenue',
};
