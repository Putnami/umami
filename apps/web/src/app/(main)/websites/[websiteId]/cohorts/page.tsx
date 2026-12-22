import { page, useParams, Title } from '@putnami/web';
import { CohortsPage } from './CohortsPage';

export default page().render(function () {
  const { websiteId } = useParams<{ websiteId: string }>();

  return (
    <>
      <Title>Cohorts | Umami</Title>
      <CohortsPage websiteId={websiteId} />
    </>
  );
});
