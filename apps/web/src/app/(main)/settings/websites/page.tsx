import { page, useParams } from '@putnami/web';
import { WebsitesSettingsPage } from '../../../../lib/main/settings/websites/WebsitesSettingsPage';

export default page().render(() => {
  const { teamId } = useParams<{ teamId: string }>();

  return <WebsitesSettingsPage teamId={teamId} />;
});

export const metadata = {
  title: 'Websites',
};
