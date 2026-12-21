import { withTitle } from '@/lib/page-title';
import { page, useParams } from '@putnami/web';
import { ReplaysPage } from './ReplaysPage';

export default page().render(
  withTitle('Replays | Umami', () => {
    const { websiteId } = useParams<{ websiteId: string }>();

    return <ReplaysPage websiteId={websiteId} />;
  }),
);
