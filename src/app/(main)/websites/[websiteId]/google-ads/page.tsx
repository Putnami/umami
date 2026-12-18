import { page, Title, useParams } from '@putnami/web';
import { GoogleAdsPage } from './GoogleAdsPage';

function PageContent() {
  const { websiteId } = useParams();

  return <GoogleAdsPage websiteId={websiteId} />;
}

export default page().render(function PageContentPage() {
  return (
    <>
      <Title>Ads | Umami</Title>
      <PageContent />
    </>
  );
});
