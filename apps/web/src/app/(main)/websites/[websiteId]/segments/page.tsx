import { page, useParams, Title } from '@putnami/web';
import { SegmentsPage } from './SegmentsPage';

export default page().render(() => {
  const { websiteId } = useParams<{ websiteId: string }>();

  return (
    <>
      <Title>Segments | Umami</Title>
      <SegmentsPage websiteId={websiteId} />
    </>
  );
});
