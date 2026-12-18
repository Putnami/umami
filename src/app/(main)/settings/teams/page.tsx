import { page, Title } from '@putnami/web';
import { TeamsSettingsPage } from './TeamsSettingsPage';

function PageContent() {
  return <TeamsSettingsPage />;
}

export default page().render(function PageContentPage() {
  return (
    <>
      <Title>Teams | Settings | Umami</Title>
      <PageContent />
    </>
  );
});
