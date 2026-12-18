import { page, Title, useParams } from '@putnami/web';
import { WebsiteSettingsPage } from '@/app/(main)/settings/websites/[websiteId]/WebsiteSettingsPage';

function PageContent() {
  const { websiteId } = useParams();

  return <WebsiteSettingsPage websiteId={websiteId} />;
}

export default page().render(function PageContentPage() {
  return (
    <>
      <Title>Website | Admin | Umami</Title>
      <PageContent />
    </>
  );
});
