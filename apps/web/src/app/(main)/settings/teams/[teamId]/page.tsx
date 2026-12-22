import { page, useParams, Title } from '@putnami/web';
import { TeamSettingsPage } from './TeamSettingsPage';

export default page().render(() => {
  const { teamId } = useParams<{ teamId: string }>();

  return (
    <>
      <Title>Teams | Settings | Umami</Title>
      <TeamSettingsPage teamId={teamId} />
    </>
  );
});
