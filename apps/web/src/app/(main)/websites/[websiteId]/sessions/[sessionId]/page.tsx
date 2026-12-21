import { withTitle } from '@/lib/page-title';
import { page, useParams } from '@putnami/web';
import { SessionProfile } from '@/app/(main)/websites/[websiteId]/sessions/SessionProfile';

export default page().render(
  withTitle('Session | Umami', () => {
    const { websiteId, sessionId } = useParams<{ websiteId: string; sessionId: string }>();

    return <SessionProfile websiteId={websiteId} sessionId={sessionId} />;
  }),
);
