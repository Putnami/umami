import { page, useParams } from '@putnami/web';
import { withTitle } from '@/lib/page-title';
import { AdminTeamPage } from './AdminTeamPage';

export default page().render(withTitle('Team | Admin | Umami', function () {
  const { teamId } = useParams<{ teamId: string }>();

  return <AdminTeamPage teamId={teamId} />;
}));

