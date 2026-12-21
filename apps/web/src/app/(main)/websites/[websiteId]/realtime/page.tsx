import { withTitle } from '@/lib/page-title';
import { page, useParams } from '@putnami/web';
import { RealtimePage } from './RealtimePage';

export default page().render(
  withTitle('Real-time | Umami', () => {
    const { websiteId } = useParams<{ websiteId: string }>();

    return <RealtimePage websiteId={websiteId} />;
  }),
);
