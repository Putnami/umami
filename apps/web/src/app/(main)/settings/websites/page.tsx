import { page, useParams } from '@putnami/web';
import { WebsitesSettingsPage } from '../../../../lib/main/settings/websites/WebsitesSettingsPage';

export default page().render(function () {
  const { teamId } = useParams<{ teamId: string }>();

  return <WebsitesSettingsPage teamId={teamId} />;
});

export const metadata = {
  title: 'Websites',
};
