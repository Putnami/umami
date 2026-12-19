import { page } from '@putnami/web';
import { AdminWebsitesPage } from '../../../../lib/main/admin/websites/AdminWebsitesPage';

export default page().render(() => <AdminWebsitesPage />);
export const metadata = {
  title: 'Websites',
};
