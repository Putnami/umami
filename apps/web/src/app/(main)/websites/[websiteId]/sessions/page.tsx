import { page, useParams } from '@putnami/web';
import { SessionsPage } from '../../../../../lib/main/websites/[websiteId]/sessions/SessionsPage';

export default page().render(function () {
  const { websiteId } = useParams<{ websiteId: string }>();

  return <SessionsPage websiteId={websiteId} />;
});

export const metadata = {
  title: 'Sessions',
};
