import { page, useParams } from '@putnami/web';
import { WebsiteSettingsPage } from '@/app/(main)/settings/websites/[websiteId]/WebsiteSettingsPage';
import { withTitle } from '@/lib/page-title';

export default page().render(
  withTitle('Website | Admin | Umami', () => {
    const { websiteId } = useParams<{ websiteId: string }>();

    return <WebsiteSettingsPage websiteId={websiteId} />;
  }),
);
