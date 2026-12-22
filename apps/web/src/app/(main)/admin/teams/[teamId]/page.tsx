import { page, useParams, Title } from '@putnami/web';
import { AdminTeamPage } from './AdminTeamPage';

export default page().render(function () {
  const { teamId } = useParams<{ teamId: string }>();

  return (
    <>
      <Title>Team | Admin | Umami</Title>
      <AdminTeamPage teamId={teamId} />
    </>
  );
});
