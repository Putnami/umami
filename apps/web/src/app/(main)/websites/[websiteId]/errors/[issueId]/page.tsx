import { page, useParams } from '@putnami/web';
import { withTitle } from '@/lib/page-title';
import { ErrorIssuePage } from './ErrorIssuePage';

export default page().render(
  withTitle('Error details | Umami', function Page() {
    const { websiteId, issueId } = useParams<{ websiteId: string; issueId: string }>();

    return <ErrorIssuePage websiteId={websiteId} issueId={issueId} />;
  }),
);
