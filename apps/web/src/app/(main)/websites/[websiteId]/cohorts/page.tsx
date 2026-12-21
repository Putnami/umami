import { withTitle } from '@/lib/page-title';
import { page, useParams } from '@putnami/web';
import { CohortsPage } from './CohortsPage';

export default page().render(withTitle('Cohorts | Umami', function () {
  const { websiteId } = useParams<{ websiteId: string }>();

  return <CohortsPage websiteId={websiteId} />;
}));
