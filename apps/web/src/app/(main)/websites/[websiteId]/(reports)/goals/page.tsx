import { withTitle } from '@/lib/page-title';
import { page, useParams } from '@putnami/web';
import { GoalsPage } from './GoalsPage';

export default page().render(
  withTitle('Goals | Umami', () => {
    const { websiteId } = useParams<{ websiteId: string }>();

    return <GoalsPage websiteId={websiteId} />;
  }),
);
