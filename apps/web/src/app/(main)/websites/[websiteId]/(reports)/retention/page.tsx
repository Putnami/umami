import { page, useParams } from '@putnami/web';
import { RetentionPage } from '../../../../../../lib/main/websites/[websiteId]/reports/retention/RetentionPage';

export default page().render(function () {
  const { websiteId } = useParams<{ websiteId: string }>();

  return <RetentionPage websiteId={websiteId} />;
});

export const metadata = {
  title: 'Retention',
};
