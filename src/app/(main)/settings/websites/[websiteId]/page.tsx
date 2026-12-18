import { page, Title, useParams } from '@putnami/web';
import { WebsiteSettingsPage } from './WebsiteSettingsPage';

function PageContent() {
  const { websiteId } = useParams();

  return <WebsiteSettingsPage websiteId={websiteId} />;
}

export default page().render(function PageContentPage() {
  return (
    <>
      <Title>Website | Settings | Umami</Title>
      <PageContent />
    </>
  );
});
