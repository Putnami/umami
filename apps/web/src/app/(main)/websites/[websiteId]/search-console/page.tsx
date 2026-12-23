import { page, useParams } from '@putnami/web';
import { withTitle } from '@/lib/page-title';
import { SearchConsolePage } from './SearchConsolePage';

export default page().render(
  withTitle('Searches | Umami', function Page() {
    const { websiteId } = useParams<{ websiteId: string }>();

    return <SearchConsolePage websiteId={websiteId} />;
  }),
);
