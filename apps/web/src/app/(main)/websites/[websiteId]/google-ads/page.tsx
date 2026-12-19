import { page, useParams, Title } from '@putnami/web';
import { notFound } from '@/lib/next/navigation';
import { GoogleAdsPage } from '../../../../../lib/main/websites/[websiteId]/google-ads/GoogleAdsPage';

function PageContent() {
  // Google Ads is a Cloud integration.
  if (!process.env.cloudMode) {
    notFound();
  }

  const { websiteId } = useParams<{ websiteId: string }>();

  return <GoogleAdsPage websiteId={websiteId} />;
}

// The title of the former `metadata` export, in the template of the Next.js layout.
export default page().render(() => (
  <>
    <Title>{'Ads | Umami'}</Title>
    <PageContent />
  </>
));
