import { page, useParams, Title } from '@putnami/web';
import { FunnelsPage } from '../../../../../../lib/main/websites/[websiteId]/reports/funnels/FunnelsPage';

function PageContent() {
  const { websiteId } = useParams<{ websiteId: string }>();

  return <FunnelsPage websiteId={websiteId} />;
}

// The title of the former `metadata` export, in the template of the Next.js layout.
export default page().render(() => (
  <>
    <Title>{'Funnels | Umami'}</Title>
    <PageContent />
  </>
));
