import { page } from '@putnami/web';
import { withTitle } from '@/lib/page-title';
import { WebsitesPage } from './WebsitesPage';

export default page().render(withTitle('Websites | Umami', function () {
  return <WebsitesPage />;
}));

