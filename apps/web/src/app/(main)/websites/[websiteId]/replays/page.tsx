import { page, useParams } from '@putnami/web';
import { ReplaysPage } from '../../../../../lib/main/websites/[websiteId]/replays/ReplaysPage';

export default page().render(function () {
  const { websiteId } = useParams<{ websiteId: string }>();

  return <ReplaysPage websiteId={websiteId} />;
});

export const metadata = {
  title: 'Replays',
};
