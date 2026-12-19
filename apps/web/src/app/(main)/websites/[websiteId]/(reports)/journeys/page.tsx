import { page, useParams } from '@putnami/web';
import { JourneysPage } from '../../../../../../lib/main/websites/[websiteId]/reports/journeys/JourneysPage';

export default page().render(function () {
  const { websiteId } = useParams<{ websiteId: string }>();

  return <JourneysPage websiteId={websiteId} />;
});

export const metadata = {
  title: 'Journeys',
};
