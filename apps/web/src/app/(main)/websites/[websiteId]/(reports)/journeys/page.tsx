import { page, useParams, Title } from '@putnami/web';
import { JourneysPage } from './JourneysPage';

export default page().render(function () {
  const { websiteId } = useParams<{ websiteId: string }>();

  return (
    <>
      <Title>Journeys | Umami</Title>
      <JourneysPage websiteId={websiteId} />
    </>
  );
});
