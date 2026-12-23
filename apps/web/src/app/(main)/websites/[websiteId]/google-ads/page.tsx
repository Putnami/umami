import { page, useParams } from '@putnami/web';
import { withTitle } from '@/lib/page-title';
import { GoogleAdsPage } from './GoogleAdsPage';

export default page().render(
  withTitle('Ads | Umami', function Page() {
    const { websiteId } = useParams<{ websiteId: string }>();

    return <GoogleAdsPage websiteId={websiteId} />;
  }),
);
