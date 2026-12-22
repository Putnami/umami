import { page, useParams, Title } from '@putnami/web';
import { WebsiteSettingsPage } from './WebsiteSettingsPage';

export default page().render(function () {
  const { websiteId } = useParams<{ websiteId: string }>();

  return (
    <>
      <Title>Website | Settings | Umami</Title>
      <WebsiteSettingsPage websiteId={websiteId} />
    </>
  );
});
