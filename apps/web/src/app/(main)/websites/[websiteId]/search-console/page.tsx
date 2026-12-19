import { page, useParams } from '@putnami/web';
import { notFound } from '@/lib/next/navigation';
import { SearchConsolePage } from '../../../../../lib/main/websites/[websiteId]/search-console/SearchConsolePage';

export default page().render(function Page() {
  // Google Search Console is a Cloud integration.
  if (!process.env.cloudMode) {
    notFound();
  }

  const { websiteId } = useParams<{ websiteId: string }>();

  return <SearchConsolePage websiteId={websiteId} />;
});

export const metadata = {
  title: 'Searches',
};
