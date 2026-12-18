import { page, Title, useParams } from '@putnami/web';
import { SearchConsolePage } from './SearchConsolePage';

function PageContent() {
  const { websiteId } = useParams();

  return <SearchConsolePage websiteId={websiteId} />;
}

export default page().render(function PageContentPage() {
  return (
    <>
      <Title>Searches | Umami</Title>
      <PageContent />
    </>
  );
});
