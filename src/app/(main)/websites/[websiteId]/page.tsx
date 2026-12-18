import { page, Title, useParams } from '@putnami/web';
import { WebsitePage } from './WebsitePage';

function PageContent() {
  const { websiteId } = useParams();

  return <WebsitePage websiteId={websiteId} />;
}

export default page().render(function PageContentPage() {
  return (
    <>
      <Title>Websites | Umami</Title>
      <PageContent />
    </>
  );
});
