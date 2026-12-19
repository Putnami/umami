import { page, useParams } from '@putnami/web';
import { ErrorIssuePage } from '../../../../../../lib/main/websites/[websiteId]/errors/[issueId]/ErrorIssuePage';

export default page().render(function Page() {
  return (
    <ErrorIssuePage
      {...(useParams<{ websiteId: string; issueId: string }>() as {
        websiteId: string;
        issueId: string;
      })}
    />
  );
});
export const metadata = { title: 'Error details' };
