import { withTitle } from '@/lib/page-title';
import { page, useParams } from '@putnami/web';
import { notFound } from '@/lib/navigation';
import { GoogleAdsPage } from './GoogleAdsPage';

export default page().render(
  withTitle('Ads | Umami', function Page() {
    // Google Ads is a Cloud integration.
    if (!process.env.cloudMode) {
      notFound();
    }

    const { websiteId } = useParams<{ websiteId: string }>();

    return <GoogleAdsPage websiteId={websiteId} />;
  }),
);
