import { page, useLoaderData, useParams } from '@putnami/web';
import { withTitle } from '@/lib/page-title';
import { LinkPage } from './LinkPage';

export default page().render(
  withTitle('Link | Umami', function () {
    const { linkId } = useParams<{ linkId: string }>();
    const { found } = useLoaderData<{ found: boolean }>();

    if (!found) {
      return null;
    }

    return <LinkPage linkId={linkId} />;
  }),
);
