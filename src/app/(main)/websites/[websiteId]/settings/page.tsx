import { page, Title, useParams } from '@putnami/web';
import { SettingsPage } from './SettingsPage';

function PageContent() {
  const { websiteId } = useParams();

  return <SettingsPage websiteId={websiteId} />;
}

export default page().render(function PageContentPage() {
  return (
    <>
      <Title>Settings | Umami</Title>
      <PageContent />
    </>
  );
});
