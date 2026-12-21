import { withTitle } from '@/lib/page-title';
import { page, useParams } from '@putnami/web';
import { notFound } from '@/lib/navigation';
import { SearchConsolePage } from './SearchConsolePage';

export default page().render(
  withTitle('Searches | Umami', function Page() {
    // Google Search Console is a Cloud integration.
    if (!process.env.cloudMode) {
      notFound();
    }

    const { websiteId } = useParams<{ websiteId: string }>();

    return <SearchConsolePage websiteId={websiteId} />;
  }),
);
