import { withTitle } from '@/lib/page-title';
import { page } from '@putnami/web';
import { DashboardViewPage } from './DashboardViewPage';

export default page().render(withTitle('Dashboard | Umami', function () {
  return <DashboardViewPage />;
}));
