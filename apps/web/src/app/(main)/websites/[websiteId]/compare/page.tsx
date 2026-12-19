import { page, useParams, Title } from '@putnami/web';
import { ComparePage } from '../../../../../lib/main/websites/[websiteId]/compare/ComparePage';

function PageContent() {
  const { websiteId } = useParams<{ websiteId: string }>();

  return <ComparePage websiteId={websiteId} />;
}

// The title of the former `metadata` export, in the template of the Next.js layout.
export default page().render(() => (
  <>
    <Title>{'Compare | Umami'}</Title>
    <PageContent />
  </>
));
