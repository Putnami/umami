import { page, useParams, Title } from '@putnami/web';
import { RevenuePage } from './RevenuePage';

export default page().render(function () {
  const { websiteId } = useParams<{ websiteId: string }>();

  return (
    <>
      <Title>Revenue | Umami</Title>
      <RevenuePage websiteId={websiteId} />
    </>
  );
});
