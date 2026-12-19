import { page, useParams, Title } from '@putnami/web';
import { JourneysPage } from '../../../../../../lib/main/websites/[websiteId]/reports/journeys/JourneysPage';

function PageContent() {
  const { websiteId } = useParams<{ websiteId: string }>();

  return <JourneysPage websiteId={websiteId} />;
}

// The title of the former `metadata` export, in the template of the Next.js layout.
export default page().render(() => (
  <>
    <Title>{'Journeys | Umami'}</Title>
    <PageContent />
  </>
));
