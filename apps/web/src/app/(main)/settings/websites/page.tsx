import { withTitle } from '@/lib/page-title';
import { page, useParams } from '@putnami/web';
import { WebsitesSettingsPage } from './WebsitesSettingsPage';

export default page().render(withTitle('Websites | Settings | Umami', function () {
  const { teamId } = useParams<{ teamId: string }>();

  return <WebsitesSettingsPage teamId={teamId} />;
}));
