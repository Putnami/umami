import { withTitle } from '@/lib/page-title';
import { page, useParams } from '@putnami/web';
import { ComparePage } from './ComparePage';

export default page().render(
  withTitle('Compare | Umami', () => {
    const { websiteId } = useParams<{ websiteId: string }>();

    return <ComparePage websiteId={websiteId} />;
  }),
);
