import { page, useParams, Title } from '@putnami/web';
import { SessionsPage } from '../../../../../lib/main/websites/[websiteId]/sessions/SessionsPage';

function PageContent() {
  const { websiteId } = useParams<{ websiteId: string }>();

  return <SessionsPage websiteId={websiteId} />;
}

// The title of the former `metadata` export, in the template of the Next.js layout.
export default page().render(() => (
  <>
    <Title>{'Sessions | Umami'}</Title>
    <PageContent />
  </>
));
