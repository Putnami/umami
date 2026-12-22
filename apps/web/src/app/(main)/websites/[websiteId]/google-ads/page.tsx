import { page, Title, useParams } from '@putnami/web';
import { NotFoundContent } from '@/app/NotFoundContent';
import { GoogleAdsPage } from './GoogleAdsPage';

export default page().render(function Page() {
  const { websiteId } = useParams<{ websiteId: string }>();

  return (
    <>
      <Title>Ads | Umami</Title>
      {/* A Cloud integration: Next.js rendered its not-found UI in place (notFound()). */}
      {process.env.cloudMode ? <GoogleAdsPage websiteId={websiteId} /> : <NotFoundContent />}
    </>
  );
});
