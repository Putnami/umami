import { withTitle } from '@/lib/page-title';
import { page, useParams } from '@putnami/web';
import { SettingsPage } from './SettingsPage';

export default page().render(
  withTitle('Settings | Umami', () => {
    const { websiteId } = useParams<{ websiteId: string }>();

    return <SettingsPage websiteId={websiteId} />;
  }),
);
