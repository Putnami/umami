import { withTitle } from '@/lib/page-title';
import { page, useParams } from '@putnami/web';
import { BreakdownPage } from './BreakdownPage';

export default page().render(
  withTitle('Insights | Umami', () => {
    const { websiteId } = useParams<{ websiteId: string }>();

    return <BreakdownPage websiteId={websiteId} />;
  }),
);
