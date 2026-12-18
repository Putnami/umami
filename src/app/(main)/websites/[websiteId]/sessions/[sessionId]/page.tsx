import { page, Title, useParams } from '@putnami/web';
import { SessionProfile } from '@/app/(main)/websites/[websiteId]/sessions/SessionProfile';

function PageContent() {
  const { websiteId, sessionId } = useParams();

  return <SessionProfile websiteId={websiteId} sessionId={sessionId} />;
}

export default page().render(function PageContentPage() {
  return (
    <>
      <Title>Session | Umami</Title>
      <PageContent />
    </>
  );
});
