import { page } from '@putnami/web';
import { AdminWebsitesPage } from '../../../../lib/main/admin/websites/AdminWebsitesPage';

export default page().render(function () {
  return <AdminWebsitesPage />;
});
export const metadata = {
  title: 'Websites',
};
