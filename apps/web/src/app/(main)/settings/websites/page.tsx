import { page, useParams, Title } from '@putnami/web';
import { WebsitesSettingsPage } from './WebsitesSettingsPage';

export default page().render(function () {
  const { teamId } = useParams<{ teamId: string }>();

  return (
    <>
      <Title>Websites | Settings | Umami</Title>
      <WebsitesSettingsPage teamId={teamId} />
    </>
  );
});
