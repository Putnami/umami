import { page, useParams, Title } from '@putnami/web';
import { ReplaysPage } from '../../../../../lib/main/websites/[websiteId]/replays/ReplaysPage';

function PageContent() {
  const { websiteId } = useParams<{ websiteId: string }>();

  return <ReplaysPage websiteId={websiteId} />;
}

// The title of the former `metadata` export, in the template of the Next.js layout.
export default page().render(() => (
  <>
    <Title>{'Replays | Umami'}</Title>
    <PageContent />
  </>
));
