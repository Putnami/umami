import { page, useParams, Title } from '@putnami/web';
import { GoalsPage } from './GoalsPage';

export default page().render(function () {
  const { websiteId } = useParams<{ websiteId: string }>();

  return (
    <>
      <Title>Goals | Umami</Title>
      <GoalsPage websiteId={websiteId} />
    </>
  );
});
