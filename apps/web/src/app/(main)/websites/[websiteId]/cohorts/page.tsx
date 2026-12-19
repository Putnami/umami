import { page, useParams } from '@putnami/web';
import { CohortsPage } from '../../../../../lib/main/websites/[websiteId]/cohorts/CohortsPage';

export default page().render(function () {
  const { websiteId } = useParams<{ websiteId: string }>();

  return <CohortsPage websiteId={websiteId} />;
});

export const metadata = {
  title: 'Cohorts',
};
