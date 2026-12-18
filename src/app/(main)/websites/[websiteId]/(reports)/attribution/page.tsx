import { page, Title, useParams } from '@putnami/web';
import { AttributionPage } from './AttributionPage';

function PageContent() {
  const { websiteId } = useParams();

  return <AttributionPage websiteId={websiteId} />;
}

export default page().render(function PageContentPage() {
  return (
    <>
      <Title>Attribution | Umami</Title>
      <PageContent />
    </>
  );
});
