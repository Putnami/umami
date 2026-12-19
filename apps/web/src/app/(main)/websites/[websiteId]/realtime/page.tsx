import { page, useParams, Title } from '@putnami/web';
import { RealtimePage } from '../../../../../lib/main/websites/[websiteId]/realtime/RealtimePage';

function PageContent() {
  const { websiteId } = useParams<{ websiteId: string }>();

  return <RealtimePage websiteId={websiteId} />;
}

// The title of the former `metadata` export, in the template of the Next.js layout.
export default page().render(() => (
  <>
    <Title>{'Real-time | Umami'}</Title>
    <PageContent />
  </>
));
