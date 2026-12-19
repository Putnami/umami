import { page, useParams, Title } from '@putnami/web';
import { SettingsPage } from '../../../../../lib/main/websites/[websiteId]/settings/SettingsPage';

function PageContent() {
  const { websiteId } = useParams<{ websiteId: string }>();

  return <SettingsPage websiteId={websiteId} />;
}

// The title of the former `metadata` export, in the template of the Next.js layout.
export default page().render(() => (
  <>
    <Title>{'Settings | Umami'}</Title>
    <PageContent />
  </>
));
