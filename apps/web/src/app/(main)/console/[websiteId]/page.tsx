import { page, useLoaderData, useParams } from '@putnami/web';
import { withTitle } from '@/lib/page-title';
import { TestConsolePage } from './TestConsolePage';

export default page().render(
  withTitle('Test Console | Umami', function Page() {
    const { websiteId } = useParams<{ websiteId: string }>();
    const { enabled } = useLoaderData<{ enabled: boolean }>();

    if (!enabled) {
      return null;
    }

    return <TestConsolePage websiteId={websiteId} />;
  }),
);
