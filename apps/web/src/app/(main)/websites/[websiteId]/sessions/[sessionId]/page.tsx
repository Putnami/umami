import { page, useParams, Title } from '@putnami/web';
import { SessionProfile } from '@/app/(main)/websites/[websiteId]/sessions/SessionProfile';

export default page().render(function () {
  const { websiteId, sessionId } = useParams<{ websiteId: string; sessionId: string }>();

  return (
    <>
      <Title>Session | Umami</Title>
      <SessionProfile websiteId={websiteId} sessionId={sessionId} />
    </>
  );
});
