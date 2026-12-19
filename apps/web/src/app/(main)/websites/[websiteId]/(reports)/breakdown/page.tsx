import { page, useParams, Title } from '@putnami/web';
import { BreakdownPage } from '../../../../../../lib/main/websites/[websiteId]/reports/breakdown/BreakdownPage';

function PageContent() {
  const { websiteId } = useParams<{ websiteId: string }>();

  return <BreakdownPage websiteId={websiteId} />;
}

// The title of the former `metadata` export, in the template of the Next.js layout.
export default page().render(() => (
  <>
    <Title>{'Insights | Umami'}</Title>
    <PageContent />
  </>
));
