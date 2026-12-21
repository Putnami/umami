import { withTitle } from '@/lib/page-title';
import { page } from '@putnami/web';
import { SharePage } from './SharePage';

export default page().render(withTitle('Umami', function () {
  return <SharePage />;
}));
