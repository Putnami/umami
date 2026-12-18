import { page, Title, useParams } from '@putnami/web';
import { SessionsPage } from './SessionsPage';

function PageContent() {
  const { websiteId } = useParams();

  return <SessionsPage websiteId={websiteId} />;
}

export default page().render(function PageContentPage() {
  return (
    <>
      <Title>Sessions | Umami</Title>
      <PageContent />
    </>
  );
});
