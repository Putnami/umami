import { page, useParams } from '@putnami/web';
import { withTitle } from '@/lib/page-title';
import { ErrorIssuePage } from './ErrorIssuePage';

export default page().render(
  withTitle('Error details | Umami', function Page() {
    return (
      <ErrorIssuePage
        {...(useParams<{ websiteId: string; issueId: string }>() as {
          websiteId: string;
          issueId: string;
        })}
      />
    );
  }),
);
