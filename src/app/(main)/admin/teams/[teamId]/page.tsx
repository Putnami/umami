import { page, Title, useParams } from '@putnami/web';
import { AdminTeamPage } from './AdminTeamPage';

function PageContent() {
  const { teamId } = useParams();

  return <AdminTeamPage teamId={teamId} />;
}

export default page().render(function PageContentPage() {
  return (
    <>
      <Title>Team | Admin | Umami</Title>
      <PageContent />
    </>
  );
});
