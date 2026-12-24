import { page, useParams } from '@putnami/web';
import { withTitle } from '@/lib/page-title';
import { ReplaysPage } from './ReplaysPage';

export default page().render(withTitle('Replays | Umami', function () {
  const { websiteId } = useParams<{ websiteId: string }>();

  return <ReplaysPage websiteId={websiteId} />;
}));

