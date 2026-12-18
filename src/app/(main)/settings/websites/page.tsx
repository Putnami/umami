import { page, Title, useParams } from '@putnami/web';
import { WebsitesSettingsPage } from './WebsitesSettingsPage';

function PageContent() {
  const { teamId } = useParams();

  return <WebsitesSettingsPage teamId={teamId} />;
}

export default page().render(function PageContentPage() {
  return (
    <>
      <Title>Websites | Settings | Umami</Title>
      <PageContent />
    </>
  );
});
