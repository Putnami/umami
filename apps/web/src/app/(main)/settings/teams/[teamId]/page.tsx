import { page, useParams } from '@putnami/web';
import { withTitle } from '@/lib/page-title';
import { TeamSettingsPage } from './TeamSettingsPage';

export default page().render(withTitle('Teams | Settings | Umami', function () {
  const { teamId } = useParams<{ teamId: string }>();

  return <TeamSettingsPage teamId={teamId} />;
}));

