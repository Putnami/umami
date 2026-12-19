import { page, useParams } from '@putnami/web';
import { GoalsPage } from '../../../../../../lib/main/websites/[websiteId]/reports/goals/GoalsPage';

export default page().render(function () {
  const { websiteId } = useParams<{ websiteId: string }>();

  return <GoalsPage websiteId={websiteId} />;
});

export const metadata = {
  title: 'Goals',
};
