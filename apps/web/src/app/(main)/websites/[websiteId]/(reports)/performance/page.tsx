import { page, useParams, Title } from '@putnami/web';
import { PerformancePage } from './PerformancePage';

export default page().render(function () {
  const { websiteId } = useParams<{ websiteId: string }>();

  return (
    <>
      <Title>Performance | Umami</Title>
      <PerformancePage websiteId={websiteId} />
    </>
  );
});
