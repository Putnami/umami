import { page, useParams } from '@putnami/web';
import { AttributionPage } from '../../../../../../lib/main/websites/[websiteId]/reports/attribution/AttributionPage';

export default page().render(function () {
  const { websiteId } = useParams<{ websiteId: string }>();

  return <AttributionPage websiteId={websiteId} />;
});

export const metadata = {
  title: 'Attribution',
};
