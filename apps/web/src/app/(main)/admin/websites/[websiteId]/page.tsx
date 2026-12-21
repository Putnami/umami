import { withTitle } from '@/lib/page-title';
import { page, useParams } from '@putnami/web';
import { WebsiteSettingsPage } from '@/app/(main)/settings/websites/[websiteId]/WebsiteSettingsPage';

export default page().render(
  withTitle('Website | Admin | Umami', () => {
    const { websiteId } = useParams<{ websiteId: string }>();

    return <WebsiteSettingsPage websiteId={websiteId} />;
  }),
);
