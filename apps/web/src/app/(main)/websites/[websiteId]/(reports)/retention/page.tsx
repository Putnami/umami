import { page, useParams } from '@putnami/web';
import { withTitle } from '@/lib/page-title';
import { RetentionPage } from './RetentionPage';

export default page().render(
  withTitle('Retention | Umami', () => {
    const { websiteId } = useParams<{ websiteId: string }>();

    return <RetentionPage websiteId={websiteId} />;
  }),
);
