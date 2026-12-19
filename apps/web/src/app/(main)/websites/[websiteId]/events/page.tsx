import { page, useParams, Title } from '@putnami/web';
import { EventsPage } from '../../../../../lib/main/websites/[websiteId]/events/EventsPage';

function PageContent() {
  const { websiteId } = useParams<{ websiteId: string }>();

  return <EventsPage websiteId={websiteId} />;
}

// The title of the former `metadata` export, in the template of the Next.js layout.
export default page().render(() => (
  <>
    <Title>{'Events | Umami'}</Title>
    <PageContent />
  </>
));
