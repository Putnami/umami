import { page, useParams, Title } from '@putnami/web';
import { CohortsPage } from '../../../../../lib/main/websites/[websiteId]/cohorts/CohortsPage';

function PageContent() {
  const { websiteId } = useParams<{ websiteId: string }>();

  return <CohortsPage websiteId={websiteId} />;
}

// The title of the former `metadata` export, in the template of the Next.js layout.
export default page().render(() => (
  <>
    <Title>{'Cohorts | Umami'}</Title>
    <PageContent />
  </>
));
