import { page, useParams, Title } from '@putnami/web';
import { ReplayPlayback } from '../../../../../../lib/main/websites/[websiteId]/replays/[replayId]/ReplayPlayback';

function PageContent() {
  const { websiteId, replayId } = useParams<{ websiteId: string; replayId: string }>();

  return <ReplayPlayback websiteId={websiteId} replayId={replayId} />;
}

// The title of the former `metadata` export, in the template of the Next.js layout.
export default page().render(() => (
  <>
    <Title>{'Session Replay | Umami'}</Title>
    <PageContent />
  </>
));
