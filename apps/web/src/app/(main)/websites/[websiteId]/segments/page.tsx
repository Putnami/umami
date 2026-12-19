import { page, useParams, Title } from '@putnami/web';
import { SegmentsPage } from '../../../../../lib/main/websites/[websiteId]/segments/SegmentsPage';

function PageContent() {
  const { websiteId } = useParams<{ websiteId: string }>();

  return <SegmentsPage websiteId={websiteId} />;
}

// The title of the former `metadata` export, in the template of the Next.js layout.
export default page().render(() => (
  <>
    <Title>{'Segments | Umami'}</Title>
    <PageContent />
  </>
));
