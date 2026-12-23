import { page, useParams } from '@putnami/web';
import { withTitle } from '@/lib/page-title';
import { ComparePage } from './ComparePage';

export default page().render(
  withTitle('Compare | Umami', () => {
    const { websiteId } = useParams<{ websiteId: string }>();

    return <ComparePage websiteId={websiteId} />;
  }),
);
