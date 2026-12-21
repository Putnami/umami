import { withTitle } from '@/lib/page-title';
import { page, useParams } from '@putnami/web';
import { RevenuePage } from './RevenuePage';

export default page().render(
  withTitle('Revenue | Umami', () => {
    const { websiteId } = useParams<{ websiteId: string }>();

    return <RevenuePage websiteId={websiteId} />;
  }),
);
