import { page, useParams } from '@putnami/web';
import { SettingsPage } from '../../../../../lib/main/websites/[websiteId]/settings/SettingsPage';

export default page().render(function () {
  const { websiteId } = useParams<{ websiteId: string }>();

  return <SettingsPage websiteId={websiteId} />;
});

export const metadata = {
  title: 'Settings',
};
