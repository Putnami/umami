import { page, useParams, Title } from '@putnami/web';
import { RealtimePage } from './RealtimePage';

export default page().render(function () {
  const { websiteId } = useParams<{ websiteId: string }>();

  return (
    <>
      <Title>Real-time | Umami</Title>
      <RealtimePage websiteId={websiteId} />
    </>
  );
});
