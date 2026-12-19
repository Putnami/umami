import { page, useParams } from '@putnami/web';
import { AdminTeamPage } from '../../../../../lib/main/admin/teams/[teamId]/AdminTeamPage';

export default page().render(function () {
  const { teamId } = useParams<{ teamId: string }>();

  return <AdminTeamPage teamId={teamId} />;
});

export const metadata = {
  title: 'Team',
};
