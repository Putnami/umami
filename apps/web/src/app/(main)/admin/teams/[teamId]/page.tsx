import { withTitle } from '@/lib/page-title';
import { page, useParams } from '@putnami/web';
import { AdminTeamPage } from './AdminTeamPage';

export default page().render(
  withTitle('Team | Admin | Umami', () => {
    const { teamId } = useParams<{ teamId: string }>();

    return <AdminTeamPage teamId={teamId} />;
  }),
);
