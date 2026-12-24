import { page, useParams } from '@putnami/web';
import { withTitle } from '@/lib/page-title';
import { WebsitesSettingsPage } from './WebsitesSettingsPage';

export default page().render(
  withTitle('Websites | Settings | Umami', () => {
    const { teamId } = useParams<{ teamId: string }>();

    return <WebsitesSettingsPage teamId={teamId} />;
  }),
);
