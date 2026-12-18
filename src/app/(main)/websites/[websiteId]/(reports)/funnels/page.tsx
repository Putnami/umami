import { page, Title, useParams } from '@putnami/web';
import { FunnelsPage } from './FunnelsPage';

function PageContent() {
  const { websiteId } = useParams();

  return <FunnelsPage websiteId={websiteId} />;
}

export default page().render(function PageContentPage() {
  return (
    <>
      <Title>Funnels | Umami</Title>
      <PageContent />
    </>
  );
});
