import { page, useParams, Title } from '@putnami/web';
import { WebsitePage } from '../../../../lib/main/websites/[websiteId]/WebsitePage';

function PageContent() {
  const { websiteId } = useParams<{ websiteId: string }>();

  return <WebsitePage websiteId={websiteId} />;
}

// The title of the former `metadata` export, in the template of the Next.js layout.
export default page().render(() => (
  <>
    <Title>{'Websites | Umami'}</Title>
    <PageContent />
  </>
));
