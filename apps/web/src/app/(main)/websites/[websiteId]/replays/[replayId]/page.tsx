import { page, useParams, Title } from '@putnami/web';
import { ReplayPlayback } from './ReplayPlayback';

export default page().render(function () {
  const { websiteId, replayId } = useParams<{ websiteId: string; replayId: string }>();

  return (
    <>
      <Title>Session Replay | Umami</Title>
      <ReplayPlayback websiteId={websiteId} replayId={replayId} />
    </>
  );
});
