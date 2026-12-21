import { withTitle } from '@/lib/page-title';
import { page, useParams } from '@putnami/web';
import { UTMPage } from './UTMPage';

export default page().render(
  withTitle('UTM Parameters | Umami', () => {
    const { websiteId } = useParams<{ websiteId: string }>();

    return <UTMPage websiteId={websiteId} />;
  }),
);
