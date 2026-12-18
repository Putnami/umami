import { page, Title, useParams } from '@putnami/web';
import { HeatmapsPage } from './HeatmapsPage';

function PageContent() {
  const { websiteId } = useParams();

  return <HeatmapsPage websiteId={websiteId} />;
}

export default page().render(function PageContentPage() {
  return (
    <>
      <Title>Heatmaps | Umami</Title>
      <PageContent />
    </>
  );
});
