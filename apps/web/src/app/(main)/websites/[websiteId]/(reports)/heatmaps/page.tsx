import { page, useParams, Title } from '@putnami/web';
import { HeatmapsPage } from './HeatmapsPage';

export default page().render(function () {
  const { websiteId } = useParams<{ websiteId: string }>();

  return (
    <>
      <Title>Heatmaps | Umami</Title>
      <HeatmapsPage websiteId={websiteId} />
    </>
  );
});
