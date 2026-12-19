import { page, useParams, Title } from '@putnami/web';
import { notFound } from '@/lib/next/navigation';
import { SearchConsolePage } from '../../../../../lib/main/websites/[websiteId]/search-console/SearchConsolePage';

function PageContent() {
  // Google Search Console is a Cloud integration.
  if (!process.env.cloudMode) {
    notFound();
  }

  const { websiteId } = useParams<{ websiteId: string }>();

  return <SearchConsolePage websiteId={websiteId} />;
}

// The title of the former `metadata` export, in the template of the Next.js layout.
export default page().render(() => (
  <>
    <Title>{'Searches | Umami'}</Title>
    <PageContent />
  </>
));
