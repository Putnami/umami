import { page, useParams } from '@putnami/web';
import { WebsiteSettingsPage } from '../../../../../lib/main/settings/websites/[websiteId]/WebsiteSettingsPage';

export default page().render(function () {
  const { websiteId } = useParams<{ websiteId: string }>();

  return <WebsiteSettingsPage websiteId={websiteId} />;
});

export const metadata = {
  title: 'Website',
};
