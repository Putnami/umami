import { page, useParams, Title } from '@putnami/web';
import { AttributionPage } from '../../../../../../lib/main/websites/[websiteId]/reports/attribution/AttributionPage';

function PageContent() {
  const { websiteId } = useParams<{ websiteId: string }>();

  return <AttributionPage websiteId={websiteId} />;
}

// The title of the former `metadata` export, in the template of the Next.js layout.
export default page().render(() => (
  <>
    <Title>{'Attribution | Umami'}</Title>
    <PageContent />
  </>
));
