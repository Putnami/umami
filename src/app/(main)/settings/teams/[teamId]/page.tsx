import { page, Title, useParams } from '@putnami/web';
import { TeamSettingsPage } from './TeamSettingsPage';

function PageContent() {
  const { teamId } = useParams();

  return <TeamSettingsPage teamId={teamId} />;
}

export default page().render(function PageContentPage() {
  return (
    <>
      <Title>Teams | Settings | Umami</Title>
      <PageContent />
    </>
  );
});
