import { page, useParams } from '@putnami/web';
import { SessionProfile } from '@/lib/main/websites/[websiteId]/sessions/SessionProfile';

export default page().render(function () {
  const { websiteId, sessionId } = useParams<{ websiteId: string; sessionId: string }>();

  return <SessionProfile websiteId={websiteId} sessionId={sessionId} />;
});

export const metadata = {
  title: 'Session',
};
