import { withTitle } from '@/lib/page-title';
import { page, useParams } from '@putnami/web';
import { SessionsPage } from './SessionsPage';

export default page().render(
  withTitle('Sessions | Umami', () => {
    const { websiteId } = useParams<{ websiteId: string }>();

    return <SessionsPage websiteId={websiteId} />;
  }),
);
