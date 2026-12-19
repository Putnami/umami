import { page, useParams } from '@putnami/web';
import { FunnelsPage } from '../../../../../../lib/main/websites/[websiteId]/reports/funnels/FunnelsPage';

export default page().render(function () {
  const { websiteId } = useParams<{ websiteId: string }>();

  return <FunnelsPage websiteId={websiteId} />;
});

export const metadata = {
  title: 'Funnels',
};
