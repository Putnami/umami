import { page, Title, useParams } from '@putnami/web';
import { ReplayPlayback } from './ReplayPlayback';

function PageContent() {
  const { websiteId, replayId } = useParams();

  return <ReplayPlayback websiteId={websiteId} replayId={replayId} />;
}

export default page().render(function PageContentPage() {
  return (
    <>
      <Title>Session Replay | Umami</Title>
      <PageContent />
    </>
  );
});
