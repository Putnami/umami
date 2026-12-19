import { page, useParams, Title } from '@putnami/web';
import { RetentionPage } from '../../../../../../lib/main/websites/[websiteId]/reports/retention/RetentionPage';

function PageContent() {
  const { websiteId } = useParams<{ websiteId: string }>();

  return <RetentionPage websiteId={websiteId} />;
}

// The title of the former `metadata` export, in the template of the Next.js layout.
export default page().render(() => (
  <>
    <Title>{'Retention | Umami'}</Title>
    <PageContent />
  </>
));
