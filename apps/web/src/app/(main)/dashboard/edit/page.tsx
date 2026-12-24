import { page } from '@putnami/web';
import { withTitle } from '@/lib/page-title';
import { DashboardEditPage } from '../DashboardEditPage';

export default page().render(withTitle('Edit Dashboard | Umami', function () {
  return <DashboardEditPage />;
}));

