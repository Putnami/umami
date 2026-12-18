import { page, Title, useParams } from '@putnami/web';
import { ErrorsPage } from './ErrorsPage';

function PageContent() {
  const { websiteId } = useParams();
  return <ErrorsPage websiteId={websiteId} />;
}

export default page().render(function PageContentPage() {
  return (
    <>
      <Title>Errors | Umami</Title>
      <PageContent />
    </>
  );
});
