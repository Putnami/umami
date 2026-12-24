import { page, useLoaderData, useParams } from '@putnami/web';
import { withTitle } from '@/lib/page-title';
import { LinkEditPage } from './LinkEditPage';

export default page().render(
  withTitle('Edit Link | Umami', function Page() {
    const { linkId } = useParams<{ linkId: string }>();
    const { exists } = useLoaderData<{ exists: boolean }>();

    if (!exists) {
      return null;
    }

    return <LinkEditPage linkId={linkId} />;
  }),
);
