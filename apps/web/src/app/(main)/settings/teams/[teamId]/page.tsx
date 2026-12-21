import { withTitle } from '@/lib/page-title';
import { page, useParams } from '@putnami/web';
import { TeamSettingsPage } from './TeamSettingsPage';

export default page().render(
  withTitle('Teams | Settings | Umami', () => {
    const { teamId } = useParams<{ teamId: string }>();

    return <TeamSettingsPage teamId={teamId} />;
  }),
);
