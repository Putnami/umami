import { page, useParams, Title } from '@putnami/web';
import { RevenuePage } from '../../../../../../lib/main/websites/[websiteId]/reports/revenue/RevenuePage';

function PageContent() {
  const { websiteId } = useParams<{ websiteId: string }>();

  return <RevenuePage websiteId={websiteId} />;
}

// The title of the former `metadata` export, in the template of the Next.js layout.
export default page().render(() => (
  <>
    <Title>{'Revenue | Umami'}</Title>
    <PageContent />
  </>
));
