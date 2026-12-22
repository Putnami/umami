import { page, useParams, Title } from '@putnami/web';
import { WebsiteSettingsPage } from '@/app/(main)/settings/websites/[websiteId]/WebsiteSettingsPage';

export default page().render(function () {
  const { websiteId } = useParams<{ websiteId: string }>();

  return (
    <>
      <Title>Website | Admin | Umami</Title>
      <WebsiteSettingsPage websiteId={websiteId} />
    </>
  );
});
