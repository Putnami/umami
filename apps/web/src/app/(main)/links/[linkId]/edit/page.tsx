import { page, useLoaderData, useParams } from '@putnami/web';
import { withTitle } from '@/lib/page-title';
import { LinkEditPage } from './LinkEditPage';

export default page().render(
  withTitle('Edit Link | Umami', function () {
    const { linkId } = useParams<{ linkId: string }>();
    const { found } = useLoaderData<{ found: boolean }>();

    if (!found) {
      return null;
    }

    return <LinkEditPage linkId={linkId} />;
  }),
);
