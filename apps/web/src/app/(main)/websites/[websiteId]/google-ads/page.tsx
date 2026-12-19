import { page, useParams } from '@putnami/web';
import { notFound } from '@/lib/next/navigation';
import { GoogleAdsPage } from '../../../../../lib/main/websites/[websiteId]/google-ads/GoogleAdsPage';

export default page().render(function Page() {
  // Google Ads is a Cloud integration.
  if (!process.env.cloudMode) {
    notFound();
  }

  const { websiteId } = useParams<{ websiteId: string }>();

  return <GoogleAdsPage websiteId={websiteId} />;
});

export const metadata = {
  title: 'Ads',
};
