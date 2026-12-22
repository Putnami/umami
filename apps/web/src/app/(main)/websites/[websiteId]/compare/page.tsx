import { page, useParams, Title } from '@putnami/web';
import { ComparePage } from './ComparePage';

export default page().render(() => {
  const { websiteId } = useParams<{ websiteId: string }>();

  return (
    <>
      <Title>Compare | Umami</Title>
      <ComparePage websiteId={websiteId} />
    </>
  );
});
