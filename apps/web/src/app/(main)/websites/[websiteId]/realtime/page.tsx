import { page, useParams } from '@putnami/web';
import { RealtimePage } from '../../../../../lib/main/websites/[websiteId]/realtime/RealtimePage';

export default page().render(function () {
  const { websiteId } = useParams<{ websiteId: string }>();

  return <RealtimePage websiteId={websiteId} />;
});

export const metadata = {
  title: 'Real-time',
};
