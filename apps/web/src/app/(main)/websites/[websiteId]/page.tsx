import { withTitle } from '@/lib/page-title';
import { page, useParams } from '@putnami/web';
import { WebsitePage } from './WebsitePage';

export default page().render(
  withTitle('Websites | Umami', () => {
    const { websiteId } = useParams<{ websiteId: string }>();

    return <WebsitePage websiteId={websiteId} />;
  }),
);
