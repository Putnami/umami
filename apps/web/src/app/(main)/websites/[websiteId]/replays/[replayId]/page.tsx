import { page, useParams } from '@putnami/web';
import { ReplayPlayback } from '../../../../../../lib/main/websites/[websiteId]/replays/[replayId]/ReplayPlayback';

export default page().render(function () {
  const { websiteId, replayId } = useParams<{ websiteId: string; replayId: string }>();

  return <ReplayPlayback websiteId={websiteId} replayId={replayId} />;
});

export const metadata = {
  title: 'Session Replay',
};
