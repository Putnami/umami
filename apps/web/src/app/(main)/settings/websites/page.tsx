import { page, useParams, Title } from '@putnami/web';
import { WebsitesSettingsPage } from '../../../../lib/main/settings/websites/WebsitesSettingsPage';

function PageContent() {
  const { teamId } = useParams<{ teamId: string }>();

  return <WebsitesSettingsPage teamId={teamId} />;
}

// The title of the former `metadata` export, in the template of the Next.js layout.
export default page().render(() => (
  <>
    <Title>{'Websites | Settings | Umami'}</Title>
    <PageContent />
  </>
));
