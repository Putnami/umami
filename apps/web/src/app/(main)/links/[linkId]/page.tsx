import { page, useLoaderData, useParams } from '@putnami/web';
import { withTitle } from '@/lib/page-title';
import { LinkPage } from './LinkPage';

export default page().render(
  withTitle('Link | Umami', function Page() {
    const { linkId } = useParams<{ linkId: string }>();
    const { exists } = useLoaderData<{ exists: boolean }>();

    if (!exists) {
      return null;
    }

    return <LinkPage linkId={linkId} />;
  }),
);
