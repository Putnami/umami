import { page, useParams } from '@putnami/web';
import { withTitle } from '@/lib/page-title';
import { SegmentsPage } from './SegmentsPage';

export default page().render(withTitle('Segments | Umami', function () {
  const { websiteId } = useParams<{ websiteId: string }>();

  return <SegmentsPage websiteId={websiteId} />;
}));

