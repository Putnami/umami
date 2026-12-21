import { withTitle } from '@/lib/page-title';
import { page } from '@putnami/web';
import { AdminWebsitesPage } from './AdminWebsitesPage';

export default page().render(withTitle('Websites | Admin | Umami', function () {
  return <AdminWebsitesPage />;
}));
