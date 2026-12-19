import { page, useParams, Title } from '@putnami/web';
import { SessionProfile } from '@/lib/main/websites/[websiteId]/sessions/SessionProfile';

function PageContent() {
  const { websiteId, sessionId } = useParams<{ websiteId: string; sessionId: string }>();

  return <SessionProfile websiteId={websiteId} sessionId={sessionId} />;
}

// The title of the former `metadata` export, in the template of the Next.js layout.
export default page().render(() => (
  <>
    <Title>{'Session | Umami'}</Title>
    <PageContent />
  </>
));
