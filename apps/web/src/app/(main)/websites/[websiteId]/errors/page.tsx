import { page, useParams } from '@putnami/web';
import { withTitle } from '@/lib/page-title';
import { ErrorsPage } from './ErrorsPage';

export default page().render(
  withTitle('Errors | Umami', function Page() {
    const { websiteId } = useParams<{ websiteId: string }>();
    return <ErrorsPage websiteId={websiteId} />;
  }),
);
