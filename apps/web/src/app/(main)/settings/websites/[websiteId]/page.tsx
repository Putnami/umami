import { page, useParams, Title } from '@putnami/web';
import { WebsiteSettingsPage } from '../../../../../lib/main/settings/websites/[websiteId]/WebsiteSettingsPage';

function PageContent() {
  const { websiteId } = useParams<{ websiteId: string }>();

  return <WebsiteSettingsPage websiteId={websiteId} />;
}

// The title of the former `metadata` export, in the template of the Next.js layout.
export default page().render(() => (
  <>
    <Title>{'Website | Settings | Umami'}</Title>
    <PageContent />
  </>
));
