import { page, useParams } from '@putnami/web';
import { HeatmapsPage } from '../../../../../../lib/main/websites/[websiteId]/reports/heatmaps/HeatmapsPage';

export default page().render(function () {
  const { websiteId } = useParams<{ websiteId: string }>();

  return <HeatmapsPage websiteId={websiteId} />;
});

export const metadata = {
  title: 'Heatmaps',
};
