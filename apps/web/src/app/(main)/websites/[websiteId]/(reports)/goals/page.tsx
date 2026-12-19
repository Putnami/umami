import { page, useParams, Title } from '@putnami/web';
import { GoalsPage } from '../../../../../../lib/main/websites/[websiteId]/reports/goals/GoalsPage';

function PageContent() {
  const { websiteId } = useParams<{ websiteId: string }>();

  return <GoalsPage websiteId={websiteId} />;
}

// The title of the former `metadata` export, in the template of the Next.js layout.
export default page().render(() => (
  <>
    <Title>{'Goals | Umami'}</Title>
    <PageContent />
  </>
));
