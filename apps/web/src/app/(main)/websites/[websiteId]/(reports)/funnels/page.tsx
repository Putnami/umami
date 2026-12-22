import { page, useParams, Title } from '@putnami/web';
import { FunnelsPage } from './FunnelsPage';

export default page().render(function () {
  const { websiteId } = useParams<{ websiteId: string }>();

  return (
    <>
      <Title>Funnels | Umami</Title>
      <FunnelsPage websiteId={websiteId} />
    </>
  );
});
