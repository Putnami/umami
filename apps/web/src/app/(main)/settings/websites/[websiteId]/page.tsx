import { page, useParams } from '@putnami/web';
import { withTitle } from '@/lib/page-title';
import { WebsiteSettingsPage } from './WebsiteSettingsPage';

export default page().render(
  withTitle('Website | Settings | Umami', () => {
    const { websiteId } = useParams<{ websiteId: string }>();

    return <WebsiteSettingsPage websiteId={websiteId} />;
  }),
);
