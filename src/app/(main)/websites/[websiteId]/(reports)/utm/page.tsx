import { page, Title, useParams } from '@putnami/web';
import { UTMPage } from './UTMPage';

function PageContent() {
  const { websiteId } = useParams();

  return <UTMPage websiteId={websiteId} />;
}

export default page().render(function PageContentPage() {
  return (
    <>
      <Title>UTM Parameters | Umami</Title>
      <PageContent />
    </>
  );
});
