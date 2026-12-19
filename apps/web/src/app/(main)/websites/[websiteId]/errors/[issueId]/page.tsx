import { page, useParams, Title } from '@putnami/web';
import { ErrorIssuePage } from '../../../../../../lib/main/websites/[websiteId]/errors/[issueId]/ErrorIssuePage';

function PageContent() {
  return (
    <ErrorIssuePage
      {...(useParams<{ websiteId: string; issueId: string }>() as {
        websiteId: string;
        issueId: string;
      })}
    />
  );
}

// The title of the former `metadata` export, in the template of the Next.js layout.
export default page().render(() => (
  <>
    <Title>{'Error details | Umami'}</Title>
    <PageContent />
  </>
));
