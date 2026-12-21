import { withTitle } from '@/lib/page-title';
import { page, useParams } from '@putnami/web';
import { ReplayPlayback } from './ReplayPlayback';

export default page().render(
  withTitle('Session Replay | Umami', () => {
    const { websiteId, replayId } = useParams<{ websiteId: string; replayId: string }>();

    return <ReplayPlayback websiteId={websiteId} replayId={replayId} />;
  }),
);
