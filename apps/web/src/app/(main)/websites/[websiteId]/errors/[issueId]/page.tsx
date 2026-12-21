import { withTitle } from '@/lib/page-title';
import { page, useParams } from '@putnami/web';
import { ErrorIssuePage } from './ErrorIssuePage';

export default page().render(
  withTitle('Error details | Umami', function Page() {
    return <ErrorIssuePage {...(useParams() as { websiteId: string; issueId: string })} />;
  }),
);
