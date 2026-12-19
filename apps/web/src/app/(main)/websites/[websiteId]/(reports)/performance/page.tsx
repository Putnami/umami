import { page, useParams, Title } from '@putnami/web';
import { PerformancePage } from '../../../../../../lib/main/websites/[websiteId]/reports/performance/PerformancePage';

function PageContent() {
  const { websiteId } = useParams<{ websiteId: string }>();

  return <PerformancePage websiteId={websiteId} />;
}

// The title of the former `metadata` export, in the template of the Next.js layout.
export default page().render(() => (
  <>
    <Title>{'Performance | Umami'}</Title>
    <PageContent />
  </>
));
