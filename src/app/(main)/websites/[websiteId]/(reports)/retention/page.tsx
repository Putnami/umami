import { page, Title, useParams } from '@putnami/web';
import { RetentionPage } from './RetentionPage';

function PageContent() {
  const { websiteId } = useParams();

  return <RetentionPage websiteId={websiteId} />;
}

export default page().render(function PageContentPage() {
  return (
    <>
      <Title>Retention | Umami</Title>
      <PageContent />
    </>
  );
});
