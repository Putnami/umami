import { page, useParams } from '@putnami/web';
import { SegmentsPage } from '../../../../../lib/main/websites/[websiteId]/segments/SegmentsPage';

export default page().render(function () {
  const { websiteId } = useParams<{ websiteId: string }>();

  return <SegmentsPage websiteId={websiteId} />;
});

export const metadata = {
  title: 'Segments',
};
