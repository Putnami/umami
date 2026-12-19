import { page, useParams } from '@putnami/web';
import { BreakdownPage } from '../../../../../../lib/main/websites/[websiteId]/reports/breakdown/BreakdownPage';

export default page().render(function () {
  const { websiteId } = useParams<{ websiteId: string }>();

  return <BreakdownPage websiteId={websiteId} />;
});

export const metadata = {
  title: 'Insights',
};
